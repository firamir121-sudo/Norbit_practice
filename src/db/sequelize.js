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
        `ALTER TABLE IF EXISTS masterclasses ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS masterclasses ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS masterclass_bookings ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
        `ALTER TABLE IF EXISTS masterclass_bookings ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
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
        'masterclasses',
        'masterclass_bookings',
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
    const { User, MenuItem, RestaurantTable, Masterclass } = models;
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
                name: 'гӀазан-гриль со специями',
                category: 'Мангал',
                price: 420,
                description: 'Маринованное, прожаренное, свежие специи',
                available: true,
            },
            {
                name: 'Салат-микс с сыром',
                category: 'Салаты',
                price: 360,
                description: 'Листья, томаты, орехи, соус',
                available: true,
            },
            {
                name: 'Стейк медиум рибай',
                category: 'Горячее',
                price: 1450,
                description: 'Стейк с гарниром, соус на выбор',
                available: true,
            },
        ]);
        logger.info('Seed: menu items added');
    }

    const tablesCount = await RestaurantTable.count();
    if (tablesCount === 0) {
        await RestaurantTable.bulkCreate([
            { name: 'A1', capacity: 2, location: 'Зал 1' },
            { name: 'A2', capacity: 4, location: 'Зал 1' },
            { name: 'B1', capacity: 6, location: 'Зал 2' },
        ]);
        logger.info('Seed: tables added');
    }

    const mcCount = await Masterclass.count();
    if (mcCount === 0) {
        await Masterclass.bulkCreate([
            {
                title: 'Основы барной культуры',
                description: 'Простые коктейли за 2 часа',
                starts_at: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                capacity: 12,
                price: 1500,
            },
            {
                title: 'Стейк: от прожарки до подачи',
                description: 'Техника прожарки и подачи',
                starts_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
                capacity: 10,
                price: 2000,
            },
        ]);
        logger.info('Seed: masterclasses added');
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
