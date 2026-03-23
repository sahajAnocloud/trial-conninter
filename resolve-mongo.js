const dns = require('dns');
const fs = require('fs');

dns.resolveTxt('cluster0.aicogxn.mongodb.net', (err, txts) => {
  dns.resolveSrv('_mongodb._tcp.cluster0.aicogxn.mongodb.net', (err, addresses) => {
    fs.writeFileSync('mongo-records.json', JSON.stringify({txts, addresses}, null, 2));
    console.log("Done");
  });
});
