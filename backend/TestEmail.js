const sendEmail = require('./utils/email'); // adjust path if needed
require('dotenv').config({ path: './config/config.env' });

(async () => {
  try {
    await sendEmail({
      email: 'sanjaikumar2311@gmail.com', // use your own test email
      subject: '✅ Test Email from Node.js',
      message: 'Hello! This is a test email from your disaster app.',
    });
    console.log('✅ Email sent successfully!');
  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
  }
})();

// sanjaikumar2311@