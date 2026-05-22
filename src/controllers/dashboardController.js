const prisma = require("../prisma");

// Fetch all folders belonging to the logged in user and render the dashboard
const getDashboard = async (req, res) => {
    const folders = await prisma.folder.findMany({
        where: { userId: req.user.id }, // only get folderd that belong to this user
        include: { files: true }, // include each folder's files so we can show file counts
    });

    res.render("dashboard", {
        user: req.user, // pass the user so the view can say "hellow david"
        folders, // pass the folders so the view can list them
    });
};

module.exports = { getDashboard };