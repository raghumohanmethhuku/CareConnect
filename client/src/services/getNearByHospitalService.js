import axios from "axios";

const getNearbyHospitals = async (latitude, longitude) => {

    const query = `
[out:json];

node
["amenity"="hospital"]
(around:5000,${latitude},${longitude});

out;
`;

    const response = await axios.post(
        "https://overpass-api.de/api/interpreter",
        query,
        {
            headers: {
                "Content-Type": "text/plain"
            }
        }
    );

    return response.data.elements;
};

export default getNearbyHospitals;