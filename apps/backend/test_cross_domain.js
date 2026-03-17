require('dotenv').config();
const { sendContactNotification } = require('./utils/mailer');

async function testCrossDomain() {
  console.log('--- CROSS-DOMAIN TEST START ---');
  // Temporary override for testing
  const originalAdmin = process.env.ADMIN_EMAIL;
  process.env.ADMIN_EMAIL = 'conninter.notifications@gmail.com'; 
  
  console.log('Testing send to:', process.env.ADMIN_EMAIL);

  const testLead = {
    fullName: 'Cross-Domain Test',
    email: 'test@example.com',
    phone: '1234567890',
    company: 'Conninter Debug',
    message: 'Testing if email arrives at a different Gmail address.'
  };

  try {
    await sendContactNotification(testLead);
    console.log('✅ Send function finished.');
  } catch (error) {
    console.error('❌ Send function ERRORED:', error);
  }
}

testCrossDomain();
