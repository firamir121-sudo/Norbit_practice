require('express-async-errors');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
const { errors: celebrateErrors } = require('celebrate');
const swaggerUi = require('swagger-ui-express');
const { swaggerSpec } = require('./config/swagger');
const { logger, morganStream } = require('./config/logger');
const { attachMetrics } = require('./metrics');
const { errorHandler } = require('./middleware/error');

const healthRoutes = require('./routes/health.routes');
const authRoutes = require('./routes/auth.routes');
const menuRoutes = require('./routes/menu.routes');
const ordersRoutes = require('./routes/orders.routes');
const bookingsRoutes = require('./routes/bookings.routes');
const tablesRoutes = require('./routes/tables.routes');
const masterclassesRoutes = require('./routes/masterclasses.routes');
const usersRoutes = require('./routes/users.routes');

const app = express();
app.set('trust proxy', 1);

app.use(cors());
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
app.use(express.json());
app.use(compression());
app.use(morgan('combined', { stream: morganStream }));

attachMetrics(app, logger);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/tables', tablesRoutes);
app.use('/api/masterclasses', masterclassesRoutes);
app.use('/api/users', usersRoutes);

const distPath = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
}
app.use('/vendor/react', express.static(path.join(__dirname, '..', 'node_modules', 'react', 'umd')));
app.use('/vendor/react-dom', express.static(path.join(__dirname, '..', 'node_modules', 'react-dom', 'umd')));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('*', (req, res) => {
    if (fs.existsSync(path.join(distPath, 'index.html'))) {
        res.sendFile(path.join(distPath, 'index.html'));
    } else {
        res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
    }
});

app.use(celebrateErrors());
app.use(errorHandler(logger));

module.exports = { app };
