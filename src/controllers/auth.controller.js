const bcrypt = require('bcryptjs');
const { logger } = require('../config/logger');
const { models } = require('../db/sequelize');
const { signToken } = require('../middleware/auth');

const { User, Op } = models;

async function register(req, res) {
    const { username, email, password, phone, role } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'username, email and password are required' });
    }
    try {
        const exists = await User.findOne({ where: { [Op.or]: [{ username }, { email }] } });
        if (exists) {
            return res.status(400).json({ message: 'User with this username/email already exists' });
        }
        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({
            username,
            email,
            phone,
            role: role && ['manager', 'admin', 'chef'].includes(role) ? role : 'customer',
            password: hash,
        });
        const token = signToken(user);
        res.status(201).json({ token, user: { id: user.id, username, email, role: user.role, phone } });
    } catch (err) {
        logger.error(`Register error: ${err.message}`);
        res.status(500).json({ message: 'Failed to register' });
    }
}

async function login(req, res) {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'username and password are required' });
    try {
        const user = await User.findOne({ where: { username } });
        if (!user) return res.status(400).json({ message: 'User not found' });
        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.status(400).json({ message: 'Invalid password' });
        const token = signToken(user);
        res.json({
            token,
            user: { id: user.id, username: user.username, email: user.email, role: user.role, phone: user.phone },
        });
    } catch (err) {
        logger.error(`Login error: ${err.message}`);
        res.status(500).json({ message: 'Failed to login' });
    }
}

async function me(req, res) {
    try {
        const user = await User.findByPk(req.user.id, { attributes: ['id', 'username', 'email', 'role', 'phone'] });
        res.json({ user });
    } catch (err) {
        logger.error(`Me error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load profile' });
    }
}

module.exports = {
    register,
    login,
    me,
};