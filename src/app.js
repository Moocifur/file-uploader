require("dotenv").config();
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const path = require("path");
require("./middleware/passport");
const prisma = require("./prisma");

const app = express();

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Body parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, "../public")));

// Session
const { PrismaSessionStore } = require("@quixo3/prisma-session-store");
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new PrismaSessionStore(prisma, {
        checkPeriod: 2 * 60 * 1000, // delete expired sessions every 2 mins
        dbRecordIdIsSessionId: true,
    }),
}));

// Passport
app.use(passport.initialize());
app.use(passport.session());

// Routes
const authRouter = require("./routes/auth");
const dashboardRouter = require("./routes/dashboard");
const foldersRouter = require("./routes/folders");
const filesRouter = require("./routes/files");
app.use("/", authRouter);
app.use("/", dashboardRouter);
app.use("/", foldersRouter);
app.use("/", filesRouter);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));