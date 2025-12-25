const express = require('express');
const { celebrate, Joi, Segments } = require('celebrate');
const { authRequired, requireRole } = require('../middleware/auth');
const { createOrder, listOrders, getOrder, updateOrderStatus } = require('../controllers/order.controller');

const router = express.Router();

router.post(
    '/',
    authRequired,
    celebrate({
        [Segments.BODY]: Joi.object({
            items: Joi.array()
                .items(Joi.object({ menuItemId: Joi.number().integer().required(), quantity: Joi.number().integer().min(1).required() }))
                .min(1)
                .required(),
            address: Joi.string().min(5).required(),
            contact_number: Joi.string().required(),
        }),
    }),
    createOrder
);

router.get('/', authRequired, listOrders);
router.get('/:id', authRequired, getOrder);
router.patch('/:id/status', authRequired, requireRole('manager', 'admin'), updateOrderStatus);

module.exports = router;
