// Cron job demo
const cron = require('node-cron');
cron.schedule('* * * * *', () => console.log('Cron job running'));