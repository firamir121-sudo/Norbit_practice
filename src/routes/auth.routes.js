const express = require('express');
const { celebrate, Joi, Segments } = require('celebrate');
const { authRequired } = require('../middleware/auth');
const { register, login, me } = require('../controllers/auth.controller');

const router = express.Router();

router.post(
    '/register',
    celebrate({
        [Segments.BODY]: Joi.object({
            username: Joi.string().min(3).max(50).required(),
            email: Joi.string().email().required(),
            phone: Joi.string().allow(null, ''),
            password: Joi.string().min(6).required(),
            role: Joi.string().valid('customer', 'manager', 'admin', 'chef').optional(),
        }),
    }),
    register
);

router.post(
    '/login',
    celebrate({
        [Segments.BODY]: Joi.object({
            username: Joi.string().required(),
            password: Joi.string().required(),
        }),
    }),
    login
);

router.get('/me', authRequired, me);

module.exports = router;
