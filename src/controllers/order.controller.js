const { logger } = require('../config/logger');
const { sequelize, models } = require('../db/sequelize');

const { MenuItem, Order, OrderItem, PaymentLog } = models;

async function createOrder(req, res) {
    const { items, address, contact_number } = req.body;
    if (!address || !contact_number) return res.status(400).json({ message: 'address and contact_number are required' });
    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: 'items array is required' });
    }
    try {
        const ids = items.map((i) => Number(i.menuItemId));
        const dbItems = await MenuItem.findAll({ where: { id: ids, available: true } });
        if (dbItems.length !== ids.length) {
            return res.status(400).json({ message: 'Some items are unavailable' });
        }
        const dbMap = new Map(dbItems.map((i) => [i.id, i]));
        const total = items.reduce((sum, item) => {
            const menuItem = dbMap.get(Number(item.menuItemId));
            return sum + Number(menuItem.price) * Number(item.quantity);
        }, 0);

        const t = await sequelize.transaction();
        try {
            const order = await Order.create(
                {
                    user_id: req.user.id,
                    total,
                    address,
                    contact_number,
                    status: 'paid',
                    payment_status: 'paid',
                    payment_method: 'online',
                },
                { transaction: t }
            );

            for (const item of items) {
                const menuItem = dbMap.get(Number(item.menuItemId));
                await OrderItem.create(
                    {
                        order_id: order.id,
                        menu_item_id: menuItem.id,
                        quantity: item.quantity,
                        price: menuItem.price,
                    },
                    { transaction: t }
                );
            }

            await PaymentLog.create(
                {
                    order_id: order.id,
                    provider_ref: `SIM-${Date.now()}`,
                    amount: total,
                    status: 'paid',
                    payload: { note: 'Simulated payment' },
                },
                { transaction: t }
            );

            await t.commit();
            const created = await Order.findByPk(order.id, {
                include: [{ model: OrderItem, as: 'items', include: [{ model: MenuItem, as: 'menuItem' }] }],
            });
            res.status(201).json(created);
        } catch (err) {
            await t.rollback();
            throw err;
        }
    } catch (err) {
        logger.error(`Order create error: ${err.message}`);
        res.status(500).json({ message: 'Failed to create order' });
    }
}

async function listOrders(req, res) {
    try {
        const where = req.user.role === 'admin' || req.user.role === 'manager' ? {} : { user_id: req.user.id };
        const orders = await Order.findAll({
            where,
            order: [['id', 'DESC']],
            include: [{ model: OrderItem, as: 'items', include: [{ model: MenuItem, as: 'menuItem' }] }],
        });
        res.json(orders);
    } catch (err) {
        logger.error(`Orders list error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load orders' });
    }
}

async function getOrder(req, res) {
    try {
        const order = await Order.findByPk(req.params.id, {
            include: [
                { model: OrderItem, as: 'items', include: [{ model: MenuItem, as: 'menuItem' }] },
                { model: PaymentLog, as: 'paymentLog' },
            ],
        });
        if (!order) return res.status(404).json({ message: 'Order not found' });
        if (req.user.role === 'customer' && order.user_id !== req.user.id) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        res.json(order);
    } catch (err) {
        logger.error(`Order get error: ${err.message}`);
        res.status(500).json({ message: 'Failed to load order' });
    }
}

async function updateOrderStatus(req, res) {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: 'status is required' });
    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        await order.update({ status });
        res.json(order);
    } catch (err) {
        logger.error(`Order status error: ${err.message}`);
        res.status(500).json({ message: 'Failed to update order status' });
    }
}

module.exports = {
    createOrder,
    listOrders,
    getOrder,
    updateOrderStatus,
};