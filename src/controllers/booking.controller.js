const { logger } = require('../config/logger');
const { models } = require('../db/sequelize');

const { TableBooking, RestaurantTable, MenuItem, Op } = models;

async function createTableBooking(req, res) {
    const { table_size, booking_time, phone, comment, table_id, preorder } = req.body;
    if (!table_size || !booking_time || !phone) {
        return res.status(400).json({ message: 'table_size, booking_time, phone are required' });
    }
    try {
        const when = new Date(booking_time);
        const nowPlus30 = new Date(Date.now() + 30 * 60 * 1000);
        if (isNaN(when.getTime()) || when < nowPlus30) {
            return res.status(400).json({ message: 'Booking time must be at least 30 minutes from now' });
        }
        let table = null;
        if (table_id) {
            table = await RestaurantTable.findByPk(table_id);
            if (!table || table.status !== 'active') {
                return res.status(400).json({ message: 'Table not found or inactive' });
            }
            if (table.capacity < table_size) {
                return res.status(400).json({ message: 'Table capacity is too small' });
            }
            const start = new Date(when.getTime() - 60 * 60 * 1000);
            const end = new Date(when.getTime() + 120 * 60 * 1000);
            const conflict = await TableBooking.findOne({
                where: {
                    table_id,
                    status: { [Op.not]: 'canceled' },
                    booking_time: { [Op.between]: [start, end] },
                },
            });
            if (conflict) {
                return res.status(400).json({ message: 'Table is already booked for this time window' });
            }
        }

        let total_preorder = null;
        let preorderPayload = null;
        if (Array.isArray(preorder) && preorder.length) {
            const ids = preorder.map((i) => i.menu_item_id);
            const dbItems = await MenuItem.findAll({ where: { id: ids, available: true } });
            const dbMap = new Map(dbItems.map((i) => [i.id, i]));
            total_preorder = preorder.reduce((sum, item) => {
                const mi = dbMap.get(item.menu_item_id);
                if (!mi) return sum;
                return sum + Number(mi.price) * item.quantity;
            }, 0);
            preorderPayload = preorder.map((i) => ({ ...i, price: dbMap.get(i.menu_item_id)?.price || null }));
        }

        const booking = await TableBooking.create({
            user_id: req.user.id,
            table_id: table ? table.id : null,
            table_size,
            booking_time: when,
            phone,
            comment,
            status: 'pending',
            preorder: preorderPayload,
            total_preorder,
        });
        res.status(201).json(booking);
    } catch (err) {
        logger.error(`Table booking error: ${err.message}`);
        res.status(500).json({ message: 'Failed to create booking' });
    }
}

async function listTableBookings(req, res) {
    try {
        const where = req.user.role === 'admin' || req.user.role === 'manager' ? {} : { user_id: req.user.id };
        const bookings = await TableBooking.findAll({
            where,
            order: [['booking_time', 'DESC']],
            include: [{ model: RestaurantTable, as: 'table' }],
        });
        res.json(bookings);
    } catch (err) {
        logger.error(`Table bookings list error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load bookings' });
    }
}

async function cancelTableBooking(req, res) {
    try {
        const booking = await TableBooking.findByPk(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        const isOwner = booking.user_id === req.user.id;
        const isStaff = req.user.role === 'admin' || req.user.role === 'manager';
        if (!isOwner && !isStaff) return res.status(403).json({ message: 'Forbidden' });
        await booking.update({ status: 'canceled' });
        res.json(booking);
    } catch (err) {
        logger.error(`Table booking cancel error: ${err.message}`);
        res.status(500).json({ message: 'Failed to cancel booking' });
    }
}

async function setTableBookingStatus(req, res) {
    const { status } = req.body;
    if (!['pending', 'confirmed', 'canceled'].includes(status || '')) {
        return res.status(400).json({ message: 'Invalid status' });
    }
    try {
        const booking = await TableBooking.findByPk(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        await booking.update({ status });
        res.json(booking);
    } catch (err) {
        logger.error(`Table booking status error: ${err.message}`);
        res.status(500).json({ message: 'Failed to update booking status' });
    }
}

module.exports = {
    createTableBooking,
    listTableBookings,
    cancelTableBooking,
    setTableBookingStatus,
};