import axiosInstance from "./axiosInstance";

export const chatWithAI = async (message, conversation) => {
    const response = await axiosInstance.post(
        "/ai-health-assistant/chat",
        {
            message,
            conversation,
        }
    );

    return response.data;
};