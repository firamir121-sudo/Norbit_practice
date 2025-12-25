const { logger } = require('../config/logger');
const { models } = require('../db/sequelize');

const { Masterclass, MasterclassBooking, User, Op } = models;

async function listMasterclasses(req, res) {
    try {
        const list = await Masterclass.findAll({ order: [['starts_at', 'ASC']] });
        res.json(list);
    } catch (err) {
        logger.error(`Masterclasses list error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load masterclasses' });
    }
}

async function createMasterclass(req, res) {
    const { title, description, starts_at, capacity, price, duration_min, status } = req.body;
    if (!title || !starts_at) return res.status(400).json({ message: 'title and starts_at are required' });
    try {
        const mc = await Masterclass.create({ title, description, starts_at, capacity, price, duration_min, status });
        res.status(201).json(mc);
    } catch (err) {
        logger.error(`Masterclass create error: ${err.message}`);
        res.status(500).json({ message: 'Failed to create masterclass' });
    }
}

async function updateMasterclass(req, res) {
    try {
        const mc = await Masterclass.findByPk(req.params.id);
        if (!mc) return res.status(404).json({ message: 'Masterclass not found' });
        await mc.update(req.body);
        res.json(mc);
    } catch (err) {
        logger.error(`Masterclass update error: ${err.message}`);
        res.status(500).json({ message: 'Failed to update masterclass' });
    }
}

async function deleteMasterclass(req, res) {
    try {
        const mc = await Masterclass.findByPk(req.params.id);
        if (!mc) return res.status(404).json({ message: 'Masterclass not found' });
        await mc.destroy();
        res.json({ message: 'Deleted' });
    } catch (err) {
        logger.error(`Masterclass delete error: ${err.message}`);
        res.status(500).json({ message: 'Failed to delete masterclass' });
    }
}

async function bookMasterclass(req, res) {
    const { seats = 1, phone } = req.body;
    if (!phone) return res.status(400).json({ message: 'phone is required' });
    try {
        const mc = await Masterclass.findByPk(req.params.id);
        if (!mc) return res.status(404).json({ message: 'Masterclass not found' });

        const bookedSeats = await MasterclassBooking.sum('seats', {
            where: { masterclass_id: mc.id, status: { [Op.not]: 'canceled' } },
        });
        if ((bookedSeats || 0) + seats > mc.capacity) {
            return res.status(400).json({ message: 'Not enough seats available' });
        }

        const booking = await MasterclassBooking.create({
            user_id: req.user.id,
            masterclass_id: mc.id,
            seats,
            phone,
            status: 'confirmed',
        });
        res.status(201).json(booking);
    } catch (err) {
        logger.error(`MC booking error: ${err.message}`);
        res.status(500).json({ message: 'Failed to book masterclass' });
    }
}

async function listMasterclassBookings(req, res) {
    try {
        const bookings = await MasterclassBooking.findAll({
            where: { masterclass_id: req.params.id },
            order: [['id', 'DESC']],
            include: [{ model: User, attributes: ['id', 'username', 'email', 'phone'] }],
        });
        res.json(bookings);
    } catch (err) {
        logger.error(`MC bookings list error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load masterclass bookings' });
    }
}

module.exports = {
    listMasterclasses,
    createMasterclass,
    updateMasterclass,
    deleteMasterclass,
    bookMasterclass,
    listMasterclassBookings,
};