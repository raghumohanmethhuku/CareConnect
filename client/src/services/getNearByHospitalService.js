import axiosInstance from "./axiosInstance";

export const getNearbyHospitals = async (latitude, longitude) => {
    const response = await axiosInstance.get("/hospitals/nearby", {
        params: {
            latitude,
            longitude,
        },
    });

    return response.data;
};