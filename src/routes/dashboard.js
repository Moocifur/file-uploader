const express = require("express");
const router = express.Router();
const { getDashboard } = require("../controllers/dashboardController");
const isAuth = require("../middleware/isAuth");

// isAuth runs first - if not logged in, redirects to /login before getDashboard ever runs
router.get("/dashboard", isAuth, getDashboard);

module.exports = router;