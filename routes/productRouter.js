const express = require('express');
const router = express.Router();
const productController = require('../module/productController');
const { isAdmin } = require('../module/authMiddleware');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);


router.get('/create', isAdmin, (req, res) => res.render('createProduct'));
router.post('/create', isAdmin, productController.createProduct);
router.post('/:id/update', isAdmin, productController.updateProduct);
router.post('/:id/delete', isAdmin, productController.deleteProduct);

module.exports = router;
