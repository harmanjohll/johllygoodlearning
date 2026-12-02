// Local PeerJS signalling server for the multiplayer tests.
// Usage: node sciencegames/test/peer-server.cjs [folder that contains node_modules/peer]
const path = require('path');
const where = process.argv[2] ? path.resolve(process.argv[2], 'node_modules/peer') : 'peer';
const { PeerServer } = require(where);
const s = PeerServer({ port: 9000, path: '/', host: '127.0.0.1', allow_discovery: true });
s.on('connection', c => console.log('connect', c.getId()));
s.on('disconnect', c => console.log('disconnect', c.getId()));
console.log('PeerJS server on 127.0.0.1:9000');
