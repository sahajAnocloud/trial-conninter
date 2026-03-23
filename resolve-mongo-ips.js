const dns = require('dns');
const fs = require('fs');

const hosts = [
  'ac-ysxjsvl-shard-00-00.aicogxn.mongodb.net',
  'ac-ysxjsvl-shard-00-01.aicogxn.mongodb.net',
  'ac-ysxjsvl-shard-00-02.aicogxn.mongodb.net'
];

let ips = [];
let pending = hosts.length;

hosts.forEach(host => {
  dns.resolve4(host, (err, addresses) => {
    if (!err && addresses.length > 0) {
      ips.push(addresses[0] + ":27017");
    }
    pending--;
    if (pending === 0) {
       fs.writeFileSync('mongo_ips.txt', ips.join(','));
       console.log("Done");
    }
  });
});
