const bcrypt = require("bcryptjs");
const passport = require("passport");
const prisma = require("../prisma");

// Show register form
const getRegister = (req, res) => {
    res.render("register");
};

// Handle register form submission
const postRegister = async (req, res) => {
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await prisma.user.create({
        data: { username, password: hashed }
    });
    res.redirect("/login");
};

// Show login form
const getLogin = (req, res) => {
    res.render("login")
};

// Handle login form submission
const postLogin = passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/login",
});

// Log the user out
const postLogout = (req, res) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect("/login");
    });
};

module.exports = { getRegister, postRegister, getLogin, postLogin, postLogout}