const dns = require('dns');
const fs = require('fs');

dns.resolveTxt('cluster0.vturwwg.mongodb.net', (err, txts) => {
  dns.resolveSrv('_mongodb._tcp.cluster0.vturwwg.mongodb.net', (err2, addresses) => {
    fs.writeFileSync('d:/Conninter-Healthcare-website/mongo-correct.json', JSON.stringify({txts, addresses}, null, 2));
    console.log("Done");
    console.log("SRV:", JSON.stringify(addresses));
    console.log("TXT:", JSON.stringify(txts));
  });
});
