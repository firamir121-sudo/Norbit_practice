function errorHandler(logger) {
    // eslint-disable-next-line no-unused-vars
    return (err, req, res, next) => {
        if (err && err.joi) {
            return res.status(400).json({ message: err.joi.message });
        }
        logger.error(`Unhandled error: ${err.stack || err.message}`);
        res.status(500).json({ message: 'Internal server error' });
    };
}

module.exports = { errorHandler };