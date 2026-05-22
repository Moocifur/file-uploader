const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
const prisma = require("../prisma");

// Login strategy — checks username and password when a login form is submitted
passport.use(new LocalStrategy(
    { usernameField: "username" },
    async (username, password, done) => {
        try {
            const user = await prisma.user.findUnique({ where: { username }});
            if (!user) return done(null, false, { message: "User not found "});

            const match = await bcrypt.compare(password, user.password);
            if (!match) return done(null, false, { message: "Wrong password" });

            return done(null, user);
        } catch (err) {
            return done(err);
        }
    }
));

// Save user id to session on login
passport.serializeUser((user, done) => done(null, user.id));

// Fetch full user from db on every request using the session id
passport.deserializeUser(async (id, done) => {
    try {
        const user = await prisma.user.findUnique({ where: { id } });
        done(null, user);
    } catch (err) {
        done(err);
    }
});

module.exports = passport;