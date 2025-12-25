const fs = require('fs');
const path = require('path');
const winston = require('winston');

const logsDir = path.join(__dirname, '..', '..', 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message }) => `${timestamp} [${level}] ${message}`)
    ),
    transports: [new winston.transports.Console(), new winston.transports.File({ filename: path.join(logsDir, 'app.log') })],
});

const morganStream = {
    write: (message) => logger.info(message.trim()),
};

module.exports = {
    logger,
    morganStream,
};
