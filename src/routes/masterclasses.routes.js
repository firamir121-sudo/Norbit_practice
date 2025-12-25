const express = require('express');
const { celebrate, Joi, Segments } = require('celebrate');
const { authRequired, requireRole } = require('../middleware/auth');
const {
    listMasterclasses,
    createMasterclass,
    updateMasterclass,
    deleteMasterclass,
    bookMasterclass,
    listMasterclassBookings,
} = require('../controllers/masterclass.controller');

const router = express.Router();

router.get('/', listMasterclasses);

router.post(
    '/',
    authRequired,
    requireRole('manager', 'admin', 'chef'),
    celebrate({
        [Segments.BODY]: Joi.object({
            title: Joi.string().required(),
            description: Joi.string().allow('', null),
            starts_at: Joi.string().required(),
            capacity: Joi.number().integer().min(1).default(10),
            price: Joi.number().precision(2).default(0),
            duration_min: Joi.number().integer().min(30).default(90),
            status: Joi.string().valid('scheduled', 'canceled').optional(),
        }),
    }),
    createMasterclass
);

router.put(
    '/:id',
    authRequired,
    requireRole('manager', 'admin', 'chef'),
    celebrate({
        [Segments.BODY]: Joi.object({
            title: Joi.string().optional(),
            description: Joi.string().allow('', null).optional(),
            starts_at: Joi.string().optional(),
            capacity: Joi.number().integer().min(1).optional(),
            price: Joi.number().precision(2).optional(),
            duration_min: Joi.number().integer().min(30).optional(),
            status: Joi.string().valid('scheduled', 'canceled').optional(),
        }),
    }),
    updateMasterclass
);

router.delete('/:id', authRequired, requireRole('manager', 'admin', 'chef'), deleteMasterclass);

router.post('/:id/bookings', authRequired, bookMasterclass);
router.get('/:id/bookings', authRequired, requireRole('manager', 'admin', 'chef'), listMasterclassBookings);

module.exports = router;
