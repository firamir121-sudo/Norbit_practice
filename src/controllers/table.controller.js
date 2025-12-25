const { logger } = require('../config/logger');
const { models } = require('../db/sequelize');

const { RestaurantTable, TableBooking, Op } = models;

async function listTables(req, res) {
    try {
        const tables = await RestaurantTable.findAll({ where: { status: 'active' }, order: [['id', 'ASC']] });
        res.json(tables);
    } catch (err) {
        logger.error(`Tables list error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load tables' });
    }
}

async function createTable(req, res) {
    const { name, capacity, location, status } = req.body;
    if (!name || !capacity) return res.status(400).json({ message: 'name and capacity are required' });
    try {
        const created = await RestaurantTable.create({ name, capacity, location, status });
        res.status(201).json(created);
    } catch (err) {
        logger.error(`Table create error: ${err.message}`);
        res.status(500).json({ message: 'Failed to create table' });
    }
}

async function updateTable(req, res) {
    try {
        const table = await RestaurantTable.findByPk(req.params.id);
        if (!table) return res.status(404).json({ message: 'Table not found' });
        await table.update(req.body);
        res.json(table);
    } catch (err) {
        logger.error(`Table update error: ${err.message}`);
        res.status(500).json({ message: 'Failed to update table' });
    }
}

async function deleteTable(req, res) {
    try {
        const table = await RestaurantTable.findByPk(req.params.id);
        if (!table) return res.status(404).json({ message: 'Table not found' });
        await table.destroy();
        res.json({ message: 'Deleted' });
    } catch (err) {
        logger.error(`Table delete error: ${err.message}`);
        res.status(500).json({ message: 'Failed to delete table' });
    }
}

async function getAvailability(req, res) {
    const { when, partySize } = req.query;
    if (!when || !partySize) return res.status(400).json({ message: 'when and partySize are required' });
    try {
        const dt = new Date(when);
        const start = new Date(dt.getTime() - 60 * 60 * 1000);
        const end = new Date(dt.getTime() + 120 * 60 * 1000);
        const busy = await TableBooking.findAll({
            where: {
                status: { [Op.not]: 'canceled' },
                booking_time: { [Op.between]: [start, end] },
            },
            attributes: ['table_id'],
        });
        const busyIds = new Set(busy.map((b) => b.table_id).filter(Boolean));
        const tables = await RestaurantTable.findAll({
            where: {
                status: 'active',
                capacity: { [Op.gte]: Number(partySize) },
            },
            order: [['capacity', 'ASC']],
        });
        const available = tables.filter((t) => !busyIds.has(t.id));
        res.json(available);
    } catch (err) {
        logger.error(`Table availability error: ${err.message}`);
        res.status(500).json({ message: 'Failed to check availability' });
    }
}

module.exports = {
    listTables,
    createTable,
    updateTable,
    deleteTable,
    getAvailability,
};