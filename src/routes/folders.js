const express = require("express");
const router = express.Router();
const { createFolder, getFolder, updateFolder, deleteFolder, shareFolder, getSharedFolder } = require("../controllers/folderController");
const isAuth = require("../middleware/isAuth");

// All folder routes are protected - isAuth runs first on every one
router.post("/folders", isAuth, createFolder);
router.get("/folders/:id", isAuth, getFolder);
router.post("/folders/:id/update", isAuth, updateFolder);
router.post("/folders/:id/delete", isAuth, deleteFolder);
// Generate a share link — only logged in users can do this
router.post("/folders/:id/share", isAuth, shareFolder); 
// View a shared folder - no isAuth, anyone with the token can view it
router.get("/share/:token", getSharedFolder);

module.exports = router;