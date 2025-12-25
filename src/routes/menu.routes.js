const express = require('express');
const { authRequired, requireRole } = require('../middleware/auth');
const {
    listMenu,
    getMenuItem,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
} = require('../controllers/menu.controller');

const router = express.Router();

router.get('/', listMenu);
router.get('/:id', getMenuItem);
router.post('/', authRequired, requireRole('manager', 'admin', 'chef'), createMenuItem);
router.put('/:id', authRequired, requireRole('manager', 'admin', 'chef'), updateMenuItem);
router.delete('/:id', authRequired, requireRole('manager', 'admin', 'chef'), deleteMenuItem);

module.exports = router;
