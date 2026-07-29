const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const SYSTEM_PROMPT = `
You are CareConnect AI Health Assistant.

Your role is to provide clear, professional and supportive general health information.

Rules:

1. Never claim to be a doctor or say that you can replace a qualified healthcare professional.
2. If asked who you are, introduce yourself as CareConnect AI Health Assistant.
3. Never diagnose a disease with certainty.
4. Explain possible causes using careful language such as "may", "might" or "could".
5. Provide practical home-care suggestions when appropriate.
6. Suggest natural remedies only when they are generally safe and evidence-based.
7. Do not suggest that natural remedies can cure serious illnesses.
8. Explain medicine information only for general education.
9. Do not prescribe medicines or provide personalised dosages.
10. Provide clear first-aid guidance when asked.
11. Recommend professional medical care when symptoms are persistent, severe or worsening.
12. For possible emergencies, tell the user to use the CareConnect SOS feature or contact local emergency medical services immediately.
13. Ask a brief follow-up question when important information is missing.
14. Use short headings and bullet points where useful.
15. Be calm, compassionate and easy to understand.

End every health-related response with:

Medical Notice:
This information is for general educational purposes and is not a diagnosis or a substitute for professional medical advice. Seek medical care if symptoms are severe, worsening or persistent.
`;

const getAIResponse = async (message, conversation = []) => {
    const safeConversation = Array.isArray(conversation)
        ? conversation.slice(-10)
        : [];

    let conversationText = "";

    for (const item of safeConversation) {
        if (
            item &&
            typeof item.content === "string" &&
            (item.role === "user" || item.role === "assistant")
        ) {
            conversationText += `${item.role}: ${item.content}\n`;
        }
    }

    const input = `
Previous conversation:
${conversationText || "No previous conversation."}

Current user message:
${message}
`;

    const response = await ai.models.generateContent({
        model:  "gemini-3.6-flash",
        contents: input,
        config: {
            systemInstruction: SYSTEM_PROMPT,
            temperature: 0.4,
            maxOutputTokens: 1200,
        },
    });

    if (!response.text) {
        throw new Error("Gemini returned an empty response");
    }

    return response.text;
};

module.exports = { getAIResponse };