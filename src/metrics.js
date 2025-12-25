const promClient = require('prom-client');

function attachMetrics(app, logger) {
    const collectDefaultMetrics = promClient.collectDefaultMetrics;
    collectDefaultMetrics({ register: promClient.register, timeout: 5000 });

    const httpRequestDurationMilliseconds = new promClient.Histogram({
        name: 'http_request_duration_ms',
        help: 'Duration of HTTP requests in ms',
        labelNames: ['method', 'route', 'code'],
        buckets: [50, 100, 200, 300, 400, 500, 1000],
    });

    const bufferSizeGauge = new promClient.Gauge({
        name: 'analytics_summaries_buffer_size',
        help: 'Synthetic buffer size metric',
        labelNames: ['name'],
    });

    app.use((req, res, next) => {
        const start = process.hrtime();
        res.on('finish', () => {
            const duration = process.hrtime(start);
            const durationInMs = duration[0] * 1000 + duration[1] / 1e6;
            const route = req.route ? req.route.path : req.path;
            httpRequestDurationMilliseconds.labels(req.method, route, res.statusCode).observe(durationInMs);
        });
        next();
    });

    setInterval(() => {
        const size = Math.floor(Math.random() * 1000);
        bufferSizeGauge.labels('default').set(size);
        logger.info(`Buffer size updated: ${size}`);
    }, 10000);

    app.get('/metrics', async (req, res) => {
        try {
            res.set('Content-Type', promClient.register.contentType);
            res.end(await promClient.register.metrics());
        } catch (err) {
            logger.error(`Prometheus metrics error: ${err.message}`);
            res.status(500).json({ message: 'Metrics collection error' });
        }
    });
}

module.exports = { attachMetrics };