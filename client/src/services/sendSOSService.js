import axiosInstance from "./axiosinstance.js";

const sendSOSService = async (sosData) => {
    const response = await axiosInstance.post(
        "/sos",
        sosData
    );

    return response.data;
};

export default sendSOSService;