const express = require('express');
const { celebrate, Joi, Segments } = require('celebrate');
const { authRequired, requireRole } = require('../middleware/auth');
const { listTables, createTable, updateTable, deleteTable, getAvailability } = require('../controllers/table.controller');

const router = express.Router();

router.get('/', listTables);

router.get(
    '/availability',
    celebrate({
        [Segments.QUERY]: Joi.object({
            when: Joi.string().required(),
            partySize: Joi.number().integer().min(1).required(),
        }),
    }),
    getAvailability
);

router.post(
    '/',
    authRequired,
    requireRole('manager', 'admin'),
    celebrate({
        [Segments.BODY]: Joi.object({
            name: Joi.string().required(),
            capacity: Joi.number().integer().min(1).required(),
            location: Joi.string().allow('', null),
            status: Joi.string().valid('active', 'inactive').optional(),
        }),
    }),
    createTable
);

router.put(
    '/:id',
    authRequired,
    requireRole('manager', 'admin'),
    celebrate({
        [Segments.BODY]: Joi.object({
            name: Joi.string().optional(),
            capacity: Joi.number().integer().min(1).optional(),
            location: Joi.string().allow('', null).optional(),
            status: Joi.string().valid('active', 'inactive').optional(),
        }),
    }),
    updateTable
);

router.delete('/:id', authRequired, requireRole('manager', 'admin'), deleteTable);

module.exports = router;
