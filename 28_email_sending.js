// Email sending demo
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({ sendmail: true });
transporter.sendMail({ to: 'test@example.com', subject: 'Test', text: 'Hello' });