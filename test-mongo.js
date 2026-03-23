const mongoose = require('mongoose');
const uri = "mongodb+srv://Conninter:EacwRRVslEClgmfc@cluster0.aicogxn.mongodb.net/conninter?retryWrites=true&w=majority";

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("SUCCESS: Connected to DB!");
    process.exit(0);
  })
  .catch(err => {
    console.error("FAILED TO CONNECT:");
    console.error(err);
    process.exit(1);
  });
