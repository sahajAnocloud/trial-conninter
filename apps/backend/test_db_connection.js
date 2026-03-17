require('dotenv').config();
const mongoose = require('mongoose');

async function testConnection() {
  const uri = process.env.MONGODB_URI;
  console.log('Testing connection to:', uri.replace(/:([^:@]+)@/, ':****@')); // Hide password
  
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ Success: Database connected successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error: Database connection failed.');
    console.error('Message:', error.message);
    console.error('Code:', error.code);
    if (error.reason) {
        console.error('Reason:', JSON.stringify(error.reason, null, 2));
    }
    process.exit(1);
  }
}

testConnection();
