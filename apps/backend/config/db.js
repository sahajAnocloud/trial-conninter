const mongoose = require('mongoose');

// Default replica-set URI — CORRECT cluster (vturwwg), bypasses SRV DNS broken on Cloud Run
const DEFAULT_URI = "mongodb://Conninter:EacwRRVslEClgmfc@ac-pztmdrz-shard-00-00.vturwwg.mongodb.net:27017,ac-pztmdrz-shard-00-01.vturwwg.mongodb.net:27017,ac-pztmdrz-shard-00-02.vturwwg.mongodb.net:27017/conninter?authSource=admin&replicaSet=atlas-4c3hgl-shard-0&retryWrites=true&w=majority&tls=true";

const MONGODB_URI = process.env.MONGODB_URI || DEFAULT_URI;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      family: 4
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

