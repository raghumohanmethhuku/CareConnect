const { getAIResponse } = require("../services/aiService");

const chatWithAI = async (req, res) => {
    try {
        const { message, conversation } = req.body;

        if (!message || message.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Message is required",
            });
        }

        const reply = await getAIResponse(message, conversation);

        return res.status(200).json({
            success: true,
            reply,
        });
    } catch (error) {
        console.error("AI ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Unable to process your request.",
        });
    }
};

module.exports = { chatWithAI };