#!/usr/bin/env python3
"""Write gamenight/offline-files.json: everything the "Save for offline" button stores.

Run from anywhere after adding or removing game files:
    python3 gamenight/tools/build-offline-list.py
Paths are relative to the site root. Tests, tools and docs are left out."""
import json, os, re, time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
AREAS = ['gamenight', 'sciencegames', 'geogames', 'shared/room', 'shared/offline', 'atlas/assets/flags']
SKIP_DIRS = {'test', 'tools', 'out', 'node_modules', '.git'}
SKIP_EXT = {'.md', '.py', '.cjs', '.mjs', '.sh', '.txt'}
files, fonts, scripts = [], set(), set()
for area in AREAS:
    for dirpath, dirnames, filenames in os.walk(ROOT / area):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS)
        for name in sorted(filenames):
            p = Path(dirpath) / name
            if p.suffix.lower() in SKIP_EXT or name.startswith('.') or name == 'offline-files.json':
                continue
            rel = p.relative_to(ROOT).as_posix()
            files.append(rel)
            if p.suffix == '.html':
                text = p.read_text(encoding='utf-8', errors='ignore')
                fonts.update(m.replace('&amp;', '&') for m in re.findall(r'https://fonts\.googleapis\.com/css2\?[^"\']+', text))
                scripts.update(re.findall(r'<script[^>]+src="(https://cdn\.tailwindcss\.com[^"]*)"', text))
files.append('index.html')
out = {'version': int(time.time()), 'files': files, 'fonts': sorted(fonts), 'scripts': sorted(scripts)}
(ROOT / 'gamenight' / 'offline-files.json').write_text(json.dumps(out, indent=0) + '\n')
size = sum((ROOT / f).stat().st_size for f in files)
print(f'{len(files)} files, {size / 1048576:.1f} MB, {len(fonts)} font sheets, {len(scripts)} scripts')
