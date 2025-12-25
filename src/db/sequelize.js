const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');
const { initModels } = require('../models');

const sequelize = new Sequelize(
    process.env.DB_DATABASE || 'gastropub',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || 'postgres',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: false,
    }
);

const models = initModels(sequelize);

async function ensureSchemaColumns(logger = console) {
    const ops = [
        `ALTER TABLE IF EXISTS users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS users ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS menu_items ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS menu_items ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS menu_items ADD COLUMN IF NOT EXISTS available BOOLEAN DEFAULT TRUE`,
        `ALTER TABLE IF EXISTS orders ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS orders ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS order_items ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS order_items ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS table_bookings ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS table_bookings ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS table_bookings ADD COLUMN IF NOT EXISTS preorder JSONB`,
        `ALTER TABLE IF EXISTS table_bookings ADD COLUMN IF NOT EXISTS total_preorder DECIMAL(10,2)`,
        `ALTER TABLE IF EXISTS payment_logs ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS payment_logs ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS restaurant_tables ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS restaurant_tables ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
    ];
    for (const sql of ops) {
        try {
            await sequelize.query(sql);
        } catch (err) {
            logger.warn(`ensureSchemaColumns skip: ${err.message}`);
        }
    }
    const tablesToPatch = [
        'users',
        'menu_items',
        'orders',
        'order_items',
        'table_bookings',
        'payment_logs',
        'restaurant_tables',
    ];
    for (const t of tablesToPatch) {
        try {
            await sequelize.query(`UPDATE ${t} SET created_at = NOW() WHERE created_at IS NULL`);
            await sequelize.query(`UPDATE ${t} SET updated_at = NOW() WHERE updated_at IS NULL`);
        } catch (err) {
            logger.warn(`patch NULL updated_at skip ${t}: ${err.message}`);
        }
    }
}

async function seedDemo(logger = console) {
    const { User, MenuItem, RestaurantTable } = models;

    const userCount = await User.count();
    if (userCount === 0) {
        const adminPwd = await bcrypt.hash('admin123', 10);
        await User.create({
            username: 'admin',
            email: 'admin@example.com',
            password: adminPwd,
            role: 'admin',
            phone: '+70000000000',
        });
        logger.info('Seed: admin user admin/admin123');
    }

    const menuCount = await MenuItem.count();
    if (menuCount === 0) {
        await MenuItem.bulkCreate([
            {
                name: 'Bruschetta with roast beef',
                category: 'Starters',
                price: 420,
                description: 'Toasted bread, roast beef, greens, sauce.',
                available: true,
            },
            {
                name: 'Tom Yum soup',
                category: 'Soups',
                price: 360,
                description: 'Coconut broth with shrimp, mushrooms, lime.',
                available: true,
            },
            {
                name: 'Ribeye steak',
                category: 'Mains',
                price: 1450,
                description: 'Marbled beef, medium doneness.',
                available: true,
            },
        ]);
        logger.info('Seed: menu items added');
    }

    const tablesCount = await RestaurantTable.count();
    if (tablesCount === 0) {
        await RestaurantTable.bulkCreate([
            { name: 'A1', capacity: 2, location: 'Hall 1' },
            { name: 'A2', capacity: 4, location: 'Hall 1' },
            { name: 'B1', capacity: 6, location: 'Hall 2' },
        ]);
        logger.info('Seed: tables added');
    }
}

async function connectAndSync(logger = console) {
    await sequelize.authenticate();
    await ensureSchemaColumns(logger);
    await sequelize.sync({ alter: true });
    await seedDemo(logger);
}

module.exports = {
    sequelize,
    models,
    connectAndSync,
};
