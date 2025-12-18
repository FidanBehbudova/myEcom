const Product = require('./product');

module.exports = {
    getAllProducts: async (req, res) => {
        try {
            const products = await Product.findAll();
            res.render('products', { products, user: req.user });
        } catch (err) {
            console.error(err);
            res.status(500).send('Server xətası');
        }
    },

    getProductById: async (req, res) => {
        try {
            const product = await Product.findOne({ where: { productId: req.params.id } });
            if (!product) return res.status(404).send('Məhsul tapılmadı');
            res.render('productDetail', { product, user: req.user });
        } catch (err) {
            console.error(err);
            res.status(500).send('Server xətası');
        }
    },

    createProduct: async (req, res) => {
        try {
            const { productName, description, img } = req.body;
            await Product.create({ productName, description, img });
            res.redirect('/products');
        } catch (err) {
            console.error(err);
            res.status(500).send('Server xətası');
        }
    },

    updateProduct: async (req, res) => {
        try {
            const { productName, description, img } = req.body;
            await Product.update(
                { productName, description, img },
                { where: { productId: req.params.id } }
            );
            res.redirect('/products/' + req.params.id);
        } catch (err) {
            console.error(err);
            res.status(500).send('Server xətası');
        }
    },

    deleteProduct: async (req, res) => {
        try {
            await Product.destroy({ where: { productId: req.params.id } });
            res.redirect('/products');
        } catch (err) {
            console.error(err);
            res.status(500).send('Server xətası');
        }
    }
};
