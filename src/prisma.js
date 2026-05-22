// kinda like pool
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
module.exports = prisma;