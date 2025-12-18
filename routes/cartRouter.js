const express = require('express');
const router = express.Router();
const cartController = require('../module/cartController');
const { isLoggedIn } = require('../module/authMiddleware');

router.get('/', isLoggedIn, cartController.showCart);
router.post('/add/:id', isLoggedIn, cartController.addToCart);
router.post('/remove/:id', isLoggedIn, cartController.removeFromCart);

module.exports = router;
