const User = require('./user');
const bcrypt = require('bcrypt');

module.exports = {
    showLogin: (req, res) => res.render('login'),

    login: async (req, res) => {
        const { username, password } = req.body;
        const user = await User.findOne({ where: { username } });
        if (!user) return res.send('İstifadəçi tapılmadı');

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.send('Şifrə səhvdir');

        req.user = user;
        res.redirect('/products');
    },

    logout: (req, res) => {
        req.user = null;
        res.redirect('/login');
    }
};
