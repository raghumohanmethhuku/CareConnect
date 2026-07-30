import axios from "axios";

export const getNearbyHospitals = async (latitude, longitude) => {
    const query = `
        [out:json][timeout:25];
        (
            node["amenity"="hospital"](around:10000,${latitude},${longitude});
            way["amenity"="hospital"](around:10000,${latitude},${longitude});
            relation["amenity"="hospital"](around:10000,${latitude},${longitude});
        );
        out center tags;
    `;

    const response = await axios.post(
        "https://overpass.kumi.systems/api/interpreter",
        `data=${encodeURIComponent(query)}`,
        {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
        }
    );

    const hospitals = response.data.elements
        .map((hospital) => {
            return {
                id: hospital.id,
                lat: hospital.lat || hospital.center?.lat,
                lon: hospital.lon || hospital.center?.lon,
                tags: hospital.tags || {},
            };
        })
        .filter((hospital) => hospital.lat && hospital.lon);

    return hospitals;
};