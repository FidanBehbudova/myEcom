const Cart = require('./cart');
const Product = require('./product');
const User = require('./user');

module.exports = {
    showCart: async (req, res) => {
        const user = req.user;
        if (!user) return res.redirect('/login');

        const products = await user.getProducts();
        res.render('cart', { products, user });
    },

    addToCart: async (req, res) => {
        const user = req.user;
        if (!user) return res.redirect('/login');

        const product = await Product.findByPk(req.params.id);
        const cart = await Cart.findOne({ where: { UserId: user.userId, ProductId: product.productId } });
        
        if (cart) {
            cart.quantity += 1;
            await cart.save();
        } else {
            await user.addProduct(product, { through: { quantity: 1 } });
        }

        res.redirect('/cart');
    },

    removeFromCart: async (req, res) => {
        const user = req.user;
        if (!user) return res.redirect('/login');

        const product = await Product.findByPk(req.params.id);
        await user.removeProduct(product);

        res.redirect('/cart');
    }
};
