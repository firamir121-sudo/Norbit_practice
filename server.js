require('dotenv').config();

const { app } = require('./src/app');
const { logger } = require('./src/config/logger');
const { connectAndSync } = require('./src/db/sequelize');

const PORT = process.env.PORT || 5000;

async function start() {
    try {
        await connectAndSync(logger);
        logger.info('Connected to PostgreSQL with Sequelize');
        app.listen(PORT, () => {
            logger.info(`Server listening on port ${PORT}`);
        });
    } catch (err) {
        logger.error(`Startup error: ${err.message}`);
        process.exit(1);
    }
}

start();
