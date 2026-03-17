require('dotenv').config();
const { sendContactNotification } = require('./utils/mailer');

async function testRealSend() {
  console.log('--- REAL EMAIL TEST START ---');
  console.log('From:', process.env.EMAIL_USER);
  console.log('To:', process.env.ADMIN_EMAIL);
  
  const testLead = {
    fullName: 'Test User (Antigravity Debug)',
    email: 'test@example.com',
    phone: '1234567890',
    company: 'Antigravity Debugging',
    message: 'This is a live test to verify email delivery is working with the new App Password.'
  };

  try {
    console.log('Attempting to send email...');
    await sendContactNotification(testLead);
    console.log('✅ Email send function completed without errors.');
  } catch (error) {
    console.error('❌ FAILED TO SEND EMAIL:', error);
  }
  process.exit();
}

testRealSend();
