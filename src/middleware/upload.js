const multer = require("multer");
const path = require("path");

// Tell Multer where to save files and what to name them
const storage = multer.diskStorage({
    destination: (req, file, cb)=> {
        cb(null, "public/uploads/"); // save files to this folder temporaily
    },
    filename: (req, file, cb) => {
        // give the file a unique name to avoid collisions
        // example: 1746123456789-photo.jpg
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    },
});

// Only allow certain file types
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.test(ext)) {
        cb(null, true); // accept the file
    } else {
        cb(new Error("File type not allowed")); // Reject it
    }
};

// Create the Multer instance with our config
const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max file size
});

module.exports = upload;