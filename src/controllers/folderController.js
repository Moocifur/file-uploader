const prisma = require("../prisma");
const { v4: uuidv4 } = require("uuid");

// Create a new folder tied to logged in user
const createFolder = async (req, res) => {
    const { name } = req.body;
    await prisma.folder.create({
        data: {
            name,
            userId: req.user.id, // tie the folder to whoever is logged in
        },
    });
    res.redirect("/dashboard");
};

// Get a single folder and all its files
const getFolder = async (req, res) => {
    const folder = await prisma.folder.findUnique({
        where: { id: parseInt(req.params.id) }, // get the id from the URL
        include: { files: true }, // include the folder's files
    });
    res.render("folder", { folder });
};

// Rename a folder
const updateFolder = async (req, res) => {
    const { name } = req.body;
    await prisma.folder.update({
        where: { id: parseInt(req.params.id) },
        data: { name },
    });
    res.redirect("/dashboard");
};

// Delete a folder
const deleteFolder = async (req, res) => {
    await prisma.folder.delete({
        where: { id: parseInt(req.params.id) },
    });
    res.redirect("/dashboard");
};

// Generate a share token for a folder with an expiry date
const shareFolder = async (req, res) => {
    const { days } = req.body; // how many days the link should last
    const token = uuidv4(); // generate a random unique token
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + parseInt(days)); // add the days to todays date

    await prisma.folder.update({
        where: { id: parseInt(req.params.id) },
        data: {
            shareToken: token,
            shareExpiresAt: expiresAt,
        },
    });

    res.redirect("/folders/" + req.params.id);
};

// Public route - anyone with the token can view the folder if it hasn't expired
const getSharedFolder = async (req, res) => {
    const folder = await prisma.folder.findUnique({
        where: { shareToken: req.params.token },
        include: { files: true },
    });

    if (!folder) {
        return res.status(404).send("Share link not found.");
    }

    if (folder.shareExpiresAt < new Date()) {
        return res.status(410).send("This share link has expired.");
    }

    res.render("shared-folder", { folder });
}
module.exports = { createFolder, getFolder, updateFolder, deleteFolder, shareFolder, getSharedFolder };