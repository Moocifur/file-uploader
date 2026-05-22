const express = require("express");
const router = express.Router();
const { uploadFile, getFile, downloadFile, deleteFile } = require("../controllers/fileController");
const isAuth = require("../middleware/isAuth");
const upload = require("../middleware/upload");

// upload.single("file") it Mutler middleare - it processes the uploaded file
// and puts the file info on req.file before the controller runs
router.post("/folders/:folderId/files", isAuth, upload.single("file"), uploadFile);
router.get("/files/:id", isAuth, getFile);
router.get("/files/:id/download", isAuth, downloadFile);
router.post("/files/:id/delete", isAuth, deleteFile);

module.exports = router;