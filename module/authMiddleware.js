function isAdmin(req, res, next) {
    if (req.user && req.user.isAdmin) return next();
    res.status(403).send('Yalnız admin əməliyyat edə bilər');
}

function isLoggedIn(req, res, next) {
    if (req.user) return next();
    res.redirect('/login');
}

module.exports = { isAdmin, isLoggedIn };
