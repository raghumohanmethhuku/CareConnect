const axios = require("axios");

const getNearbyHospitals = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        if (!latitude || !longitude) {
            return res.status(400).json({
                message: "Latitude and longitude are required",
            });
        }

        const query = `
            [out:json];
            (
                node["amenity"="hospital"](around:5000,${latitude},${longitude});
                way["amenity"="hospital"](around:5000,${latitude},${longitude});
                relation["amenity"="hospital"](around:5000,${latitude},${longitude});
            );
            out center;
        `;

        const response = await axios.post(
            "https://overpass-api.de/api/interpreter",
            query,
            {
                headers: {
                    "Content-Type": "text/plain",
                },
            }
        );

        return res.status(200).json(response.data);
    } catch (error) {
        console.error("Hospital API error:", error.message);

        return res.status(500).json({
            message: "Unable to fetch nearby hospitals",
        });
    }
};

module.exports = { getNearbyHospitals };