const EmergencyContact = require("../models/EmergencyContact");
const { updateSearchIndex } = require("../models/SOS");
const addEmergencyContact = async (req, res) => {
      try {

        const {

            name,

            phone,

            relationship

        } = req.body;

        const emergencyContact = new EmergencyContact({

            userId: req.userId,

            name,

            phone,

            relationship

        });

        await emergencyContact.save();

        return res.status(201).json({

            success: true,

            message: "Emergency contact added successfully",

            emergencyContact

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Unable to add emergency contact"

        });

    }

};
const getEmergencyContacts = async (req, res) => {
    try {
        const contacts = await EmergencyContact.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            contacts
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch emergency contacts"
        });
    }
};
const updateEmergencyContact = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone, relationship } = req.body;

        const updatedContact =
            await EmergencyContact.findOneAndUpdate(
                {
                    _id: id,
                    userId: req.userId
                },
                {
                    name,
                    phone,
                    relationship
                },
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!updatedContact) {
            return res.status(404).json({
                success: false,
                message: "Emergency contact not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Emergency contact updated successfully",
            contact: updatedContact
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Unable to update emergency contact"
        });
    }
};
const deleteEmergencyContact = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedContact =
            await EmergencyContact.findOneAndDelete({
                _id: id,
                userId: req.userId
            });

        if (!deletedContact) {
            return res.status(404).json({
                success: false,
                message: "Emergency contact not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Emergency contact deleted successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete emergency contact"
        });
    }
};
module.exports = {addEmergencyContact,getEmergencyContacts,updateEmergencyContact,deleteEmergencyContact};