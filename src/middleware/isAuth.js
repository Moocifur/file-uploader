// Midleware that protects routes from unauthenticated users
const isAuth = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next(); // User is logged in, let them through
    }
    res.redirect("/login");
};

module.exports = isAuth;