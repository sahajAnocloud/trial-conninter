require('dotenv').config({ path: './apps/backend/.env' });
const nodemailer = require('nodemailer');

console.log('Testing SMTP with:');
console.log('User:', process.env.EMAIL_USER);
console.log('Pass Length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 0);

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify(function (error, success) {
  if (error) {
    console.error('SMTP Verify Error:', error);
  } else {
    console.log('SMTP Server is ready to take our messages');
  }
  process.exit();
});
