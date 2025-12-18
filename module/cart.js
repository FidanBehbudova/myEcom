const { DataTypes } = require('sequelize');
const sequelize = require('../data/db');
const User = require('./user');
const Product = require('./product');

const Cart = sequelize.define('Cart', {
    quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    }
});

User.belongsToMany(Product, { through: Cart });
Product.belongsToMany(User, { through: Cart });

module.exports = Cart;
