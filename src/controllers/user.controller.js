const { logger } = require('../config/logger');
const { models } = require('../db/sequelize');

const { User } = models;

async function listUsers(req, res) {
    try {
        const users = await User.findAll({
            attributes: ['id', 'username', 'email', 'phone', 'role', 'created_at', 'updated_at'],
            order: [['id', 'ASC']],
        });
        res.json(users);
    } catch (err) {
        logger.error(`Users list error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load users' });
    }
}

async function updateUserRole(req, res) {
    const { role } = req.body;
    const allowed = ['customer', 'manager', 'admin', 'chef'];
    if (!allowed.includes(role)) {
        return res.status(400).json({ message: 'Invalid role' });
    }
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        await user.update({ role });
        res.json({ id: user.id, role: user.role, username: user.username, email: user.email });
    } catch (err) {
        logger.error(`Update role error: ${err.message}`);
        res.status(500).json({ message: 'Failed to update role' });
    }
}

module.exports = { listUsers, updateUserRole };