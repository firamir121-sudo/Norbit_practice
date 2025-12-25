const express = require('express');
const { celebrate, Joi, Segments } = require('celebrate');
const { authRequired, requireRole } = require('../middleware/auth');
const {
    createTableBooking,
    listTableBookings,
    cancelTableBooking,
    setTableBookingStatus,
} = require('../controllers/booking.controller');

const router = express.Router();

router.post(
    '/tables',
    authRequired,
    celebrate({
        [Segments.BODY]: Joi.object({
            table_size: Joi.number().integer().min(1).max(20).required(),
            booking_time: Joi.string().required(),
            phone: Joi.string().required(),
            comment: Joi.string().allow('', null),
            table_id: Joi.number().integer().allow(null),
            preorder: Joi.array()
                .items(Joi.object({ menu_item_id: Joi.number().integer().required(), quantity: Joi.number().integer().min(1).required() }))
                .allow(null),
        }),
    }),
    createTableBooking
);

router.get('/tables', authRequired, listTableBookings);
router.patch('/tables/:id/cancel', authRequired, cancelTableBooking);
router.patch(
    '/tables/:id/status',
    authRequired,
    requireRole('manager', 'admin'),
    celebrate({
        [Segments.BODY]: Joi.object({ status: Joi.string().valid('pending', 'confirmed', 'canceled').required() }),
        [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
    }),
    setTableBookingStatus
);

module.exports = router;
