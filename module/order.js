
const { DataTypes } = require('sequelize');
const sequelize = require('../data/db');
const User = require('./user');
const Product = require('./product');

const Order = sequelize.define('Order', {
    totalPrice: DataTypes.FLOAT,
    status: {
        type: DataTypes.STRING,
        defaultValue: 'Pending'
    }
});

const OrderItem = sequelize.define('OrderItem', {
    quantity: DataTypes.INTEGER,
    price: DataTypes.FLOAT
});

Order.belongsTo(User);
User.hasMany(Order);

Order.belongsToMany(Product, { through: OrderItem });
Product.belongsToMany(Order, { through: OrderItem });

module.exports = { Order, OrderItem };
