const express = require('express');
const router = express.Router();
const orderController = require('../module/orderController');
const { isLoggedIn } = require('../module/authMiddleware');

router.post('/checkout', isLoggedIn, orderController.checkout);

module.exports = router;
