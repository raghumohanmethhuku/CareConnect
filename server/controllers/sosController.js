const SOS = require("../models/SOS");

const sendSOS = async (req, res) => {
    try {
        const { latitude, longitude } = req.body;

        if (latitude === undefined || longitude === undefined) {
            return res.status(400).json({
                success: false,
                message: "Latitude and longitude are required"
            });
        }

        const sos = new SOS({
            userId: req.userId,
            latitude,
            longitude
        });

        await sos.save();

        return res.status(201).json({
            success: true,
            message: "SOS sent successfully",
            sos
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Unable to send SOS"
        });
    }
};

module.exports = {
    sendSOS
};