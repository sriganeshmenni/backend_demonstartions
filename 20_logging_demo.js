// Logging demo
const winston = require('winston');
const logger = winston.createLogger({ transports: [new winston.transports.Console()] });
logger.info('Logging demo');