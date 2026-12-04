// Mount one rig on its own and screenshot it after pressing its go button n times. usage: node rigshot.cjs <rig> <n,n,n> [--dark]
const { chromium } = require('playwright');
(async () => {
  const [rig, list] = process.argv.slice(2), dark = process.argv.includes('--dark');
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, colorScheme: dark ? 'dark' : 'light' })).newPage();
  await p.goto('http://localhost:8780/secondary/index.html#/');
  await p.waitForTimeout(300);
  await p.evaluate((rig) => { const v = document.querySelector('main') || document.body; v.innerHTML = '<div class="wrap page s-chemistry" style="padding:16px"><div id="host"></div></div>'; window.__r = Studio.rigs[rig](document.getElementById('host'), {}, { changed() {}, lab: {}, free: false }); }, rig);
  let done = 0;
  for (const at of list.split(',').map(Number)) {
    while (done < at) { await p.click('.rg-ctl [data-go]'); await p.waitForTimeout(1000); done++; }
    await (await p.$('#host')).screenshot({ path: `shots/inv/${rig}-${at}${dark ? '-dark' : ''}.png` });
  }
  await b.close();
})();
