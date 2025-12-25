const { logger } = require('../config/logger');
const { models } = require('../db/sequelize');

const { MenuItem } = models;

async function listMenu(req, res) {
    try {
        const items = await MenuItem.findAll({ order: [['id', 'ASC']] });
        res.json(items);
    } catch (err) {
        logger.error(`Menu list error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load menu' });
    }
}

async function getMenuItem(req, res) {
    try {
        const item = await MenuItem.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Menu item not found' });
        res.json(item);
    } catch (err) {
        logger.error(`Menu get error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load menu item' });
    }
}

async function createMenuItem(req, res) {
    const { name, description, price, category, image_url, available } = req.body;
    if (!name || !price) return res.status(400).json({ message: 'name and price are required' });
    try {
        const created = await MenuItem.create({ name, description, price, category, image_url, available });
        res.status(201).json(created);
    } catch (err) {
        logger.error(`Menu create error: ${err.message}`);
        res.status(500).json({ message: 'Failed to create menu item' });
    }
}

async function updateMenuItem(req, res) {
    try {
        const item = await MenuItem.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Menu item not found' });
        await item.update(req.body);
        res.json(item);
    } catch (err) {
        logger.error(`Menu update error: ${err.message}`);
        res.status(500).json({ message: 'Failed to update menu item' });
    }
}

async function deleteMenuItem(req, res) {
    try {
        const item = await MenuItem.findByPk(req.params.id);
        if (!item) return res.status(404).json({ message: 'Menu item not found' });
        await item.destroy();
        res.json({ message: 'Deleted' });
    } catch (err) {
        logger.error(`Menu delete error: ${err.message}`);
        res.status(500).json({ message: 'Failed to delete menu item' });
    }
}

module.exports = {
    listMenu,
    getMenuItem,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
};