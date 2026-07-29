const express = require("express");

const router = express.Router();

const { sendSOS } = require("../controllers/sosController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, sendSOS);


module.exports = router;
