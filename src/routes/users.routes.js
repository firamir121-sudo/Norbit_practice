const express = require('express');
const { celebrate, Joi, Segments } = require('celebrate');
const { authRequired, requireRole } = require('../middleware/auth');
const { listUsers, updateUserRole } = require('../controllers/user.controller');

const router = express.Router();

router.get('/', authRequired, requireRole('admin'), listUsers);
router.patch(
    '/:id/role',
    authRequired,
    requireRole('admin'),
    celebrate({
        [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
        [Segments.BODY]: Joi.object({ role: Joi.string().valid('customer', 'manager', 'admin', 'chef').required() }),
    }),
    updateUserRole
);

module.exports = router;
