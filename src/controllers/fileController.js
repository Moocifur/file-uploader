const prisma = require("../prisma");
const path = require("path");
const fs = require("fs");
const cloudinary = require("../middleware/cloudinary");

// Upload a file - Multer has already saved it to public/uploads/ by the time this runs
const uploadFile = async (req, res) => {
    const { folderId } = req.params;

    // send local file to Cloudinary, get permanent URL back
    const result = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "auto", // handles images, pdfs, and other file types
    });

    // save file info using the Cloudinary URL instead of local path
    await prisma.file.create({
        data: {
            name: req.file.originalname, // original filename from the user's computer
            size: req.file.size, // file size in bytes, provided by Multer
            url: result.secure_url, // permanent Cloudinary URL
            folderId: parseInt(folderId), // which folder this file belongs to
        },
    }),

    // delete the temp local file now that Cloudinary has it
    fs.unlink(req.file.path, (err) => {
        if (err) console.error("Could not delete temp file:", err);
    });

    res.redirect("/folders/" + folderId);
};

// Show file details - name, size, upload time
const getFile = async (req, res) => {
    const file = await prisma.file.findUnique({
        where: { id: parseInt(req.params.id)},
    });
    res.render("file", { file });
};

// Download the file - res.download() tells the browser to download it instead of displaying it
const downloadFile = async (req, res) => {
    const file = await prisma.file.findUnique({
        where: { id: parseInt(req.params.id) },
    });
    // fl_attachment tells Cloudinary to force a download instead of displaying in browser
    const downloadUrl = file.url.replace("/upload/", "/upload/fl_attachment/");
    res.redirect(downloadUrl);
    // res.redirect(file.url)
};

// Delete the file from the database and from the filesystem
const deleteFile = async (req, res) => {
    const file = await prisma.file.findUnique({
        where: { id: parseInt(req.params.id) },
    });

    // extract the public_id from the Cloudinary URL so we can delete it there too
    // Cloudinary URLs look like: https://res.cloudinary.com/cloud/image/upload/v123/filename.jpg
    const publicId = path.basename(file.url, path.extname(file.url));

    // delete from server
    await cloudinary.uploader.destroy(publicId);

    // delete from databse
    await prisma.file.delete({ where: { id: parseInt(req.params.id) } });

    res.redirect("/folders/" + file.folderId);
};

module.exports = { uploadFile, getFile, downloadFile, deleteFile };