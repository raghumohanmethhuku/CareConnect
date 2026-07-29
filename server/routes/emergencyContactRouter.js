const express = require("express");
const router = express.Router();
const {addEmergencyContact,getEmergencyContacts,updateEmergencyContact,deleteEmergencyContact} = require("../controllers/emergencyContactController");
const authMiddleware = require("../middleware/authMiddleware");
router.post( "/",authMiddleware,addEmergencyContact);
router.get( "/",authMiddleware,getEmergencyContacts);
router.put("/:id",authMiddleware,updateEmergencyContact);
router.delete("/:id",authMiddleware,deleteEmergencyContact);
module.exports = router;