const { DataTypes, Op } = require('sequelize');

function initModels(sequelize) {
    const User = sequelize.define(
        'User',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            username: { type: DataTypes.STRING, allowNull: false, unique: true },
            email: { type: DataTypes.STRING, allowNull: false, unique: true },
            phone: { type: DataTypes.STRING },
            password: { type: DataTypes.STRING, allowNull: false },
            role: {
                type: DataTypes.ENUM('customer', 'manager', 'admin', 'chef'),
                allowNull: false,
                defaultValue: 'customer',
            },
        },
        { tableName: 'users', underscored: true }
    );

    const MenuItem = sequelize.define(
        'MenuItem',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            name: { type: DataTypes.STRING, allowNull: false },
            description: { type: DataTypes.TEXT },
            price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
            category: { type: DataTypes.STRING },
            image_url: { type: DataTypes.STRING },
            available: { type: DataTypes.BOOLEAN, defaultValue: true },
        },
        { tableName: 'menu_items', underscored: true }
    );

    const Order = sequelize.define(
        'Order',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
            address: { type: DataTypes.STRING, allowNull: false },
            contact_number: { type: DataTypes.STRING, allowNull: false },
            status: {
                type: DataTypes.ENUM('pending', 'paid', 'preparing', 'delivered', 'canceled'),
                allowNull: false,
                defaultValue: 'pending',
            },
            payment_status: {
                type: DataTypes.ENUM('pending', 'paid', 'failed'),
                allowNull: false,
                defaultValue: 'pending',
            },
            payment_method: {
                type: DataTypes.ENUM('online', 'cash'),
                allowNull: false,
                defaultValue: 'online',
            },
        },
        { tableName: 'orders', underscored: true }
    );

    const OrderItem = sequelize.define(
        'OrderItem',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            quantity: { type: DataTypes.INTEGER, allowNull: false },
            price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        },
        { tableName: 'order_items', underscored: true }
    );

    const RestaurantTable = sequelize.define(
        'RestaurantTable',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            name: { type: DataTypes.STRING, allowNull: false },
            capacity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 2 },
            location: { type: DataTypes.STRING },
            status: {
                type: DataTypes.ENUM('active', 'inactive'),
                allowNull: false,
                defaultValue: 'active',
            },
        },
        { tableName: 'restaurant_tables', underscored: true }
    );

    const TableBooking = sequelize.define(
        'TableBooking',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            table_size: { type: DataTypes.INTEGER, allowNull: false },
            booking_time: { type: DataTypes.DATE, allowNull: false },
            status: {
                type: DataTypes.ENUM('pending', 'confirmed', 'canceled'),
                allowNull: false,
                defaultValue: 'pending',
            },
            phone: { type: DataTypes.STRING, allowNull: false },
            comment: { type: DataTypes.STRING },
            preorder: { type: DataTypes.JSONB },
            total_preorder: { type: DataTypes.DECIMAL(10, 2) },
        },
        { tableName: 'table_bookings', underscored: true }
    );

    const Masterclass = sequelize.define(
        'Masterclass',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            title: { type: DataTypes.STRING, allowNull: false },
            description: { type: DataTypes.TEXT },
            starts_at: { type: DataTypes.DATE, allowNull: false },
            capacity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 10 },
            price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
            duration_min: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 90 },
            status: {
                type: DataTypes.ENUM('scheduled', 'canceled'),
                allowNull: false,
                defaultValue: 'scheduled',
            },
        },
        { tableName: 'masterclasses', underscored: true }
    );

    const MasterclassBooking = sequelize.define(
        'MasterclassBooking',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            seats: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
            status: {
                type: DataTypes.ENUM('pending', 'confirmed', 'canceled'),
                allowNull: false,
                defaultValue: 'pending',
            },
            phone: { type: DataTypes.STRING, allowNull: false },
        },
        { tableName: 'masterclass_bookings', underscored: true }
    );

    const PaymentLog = sequelize.define(
        'PaymentLog',
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            provider_ref: { type: DataTypes.STRING },
            amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
            status: {
                type: DataTypes.ENUM('pending', 'paid', 'failed'),
                allowNull: false,
                defaultValue: 'pending',
            },
            payload: { type: DataTypes.JSONB },
        },
        { tableName: 'payment_logs', underscored: true }
    );

    User.hasMany(Order, { foreignKey: 'user_id' });
    Order.belongsTo(User, { foreignKey: 'user_id' });

    Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items' });
    OrderItem.belongsTo(Order, { foreignKey: 'order_id' });
    OrderItem.belongsTo(MenuItem, { foreignKey: 'menu_item_id', as: 'menuItem' });
    MenuItem.hasMany(OrderItem, { foreignKey: 'menu_item_id' });

    User.hasMany(TableBooking, { foreignKey: 'user_id' });
    TableBooking.belongsTo(User, { foreignKey: 'user_id' });
    RestaurantTable.hasMany(TableBooking, { foreignKey: 'table_id', as: 'bookings' });
    TableBooking.belongsTo(RestaurantTable, { foreignKey: 'table_id', as: 'table' });

    User.hasMany(MasterclassBooking, { foreignKey: 'user_id' });
    MasterclassBooking.belongsTo(User, { foreignKey: 'user_id' });

    Masterclass.hasMany(MasterclassBooking, { foreignKey: 'masterclass_id', as: 'bookings' });
    MasterclassBooking.belongsTo(Masterclass, { foreignKey: 'masterclass_id' });

    Order.hasOne(PaymentLog, { foreignKey: 'order_id', as: 'paymentLog' });
    PaymentLog.belongsTo(Order, { foreignKey: 'order_id' });

    return {
        User,
        MenuItem,
        Order,
        OrderItem,
        RestaurantTable,
        TableBooking,
        Masterclass,
        MasterclassBooking,
        PaymentLog,
        Op,
    };
}

module.exports = { initModels, Op };
