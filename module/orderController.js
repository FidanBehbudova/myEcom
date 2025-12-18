const { Order, OrderItem } = require('./order');
const Cart = require('./cart');
const Product = require('./product');

module.exports = {
    checkout: async (req, res) => {
        const user = req.user;
        if (!user) return res.redirect('/login');

        const products = await user.getProducts();
        let totalPrice = 0;
        products.forEach(p => {
            totalPrice += p.OrderItem ? p.OrderItem.quantity * p.price : 0;
        });

        const order = await Order.create({ totalPrice, UserId: user.userId });
        for (const p of products) {
            await OrderItem.create({
                OrderId: order.id,
                ProductId: p.productId,
                quantity: p.OrderItem.quantity,
                price: p.price
            });
        }

        await user.setProducts([]); 
        res.render('checkout', { order, user });
    }
};
