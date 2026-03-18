require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const modelsDir = path.join(__dirname, 'models');
const modelFiles = fs.readdirSync(modelsDir).filter(file => file.endsWith('.js'));

async function inspectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('--- Database Inspection ---');
    console.log(`Connected to: ${mongoose.connection.name}`);
    
    for (const file of modelFiles) {
        const Model = require(path.join(modelsDir, file));
        const count = await Model.countDocuments();
        console.log(`${Model.modelName}: ${count} documents`);
    }
    
    console.log('---------------------------');
    process.exit(0);
  } catch (err) {
    console.error('Error inspecting DB:', err.message);
    process.exit(1);
  }
}

inspectDB();
