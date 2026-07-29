import React, { useState } from "react";
import axiosInstance from "../services/axiosInstance";
import { chatWithAI } from "../services/aiService";

function AIHealthAssistant() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const selectQuickAction = (prompt) => {
        setMessage(prompt);
    };

    const sendMessage = async () => {
        if (message.trim() === "" || loading) {
            return;
        }

        const userMessage = {
            role: "user",
            content: message.trim(),
        };

        const updatedMessages = [...messages, userMessage];

        setMessages(updatedMessages);
        setMessage("");
        setLoading(true);
        setError("");

        try {
        const data = await chatWithAI(
        userMessage.content,
        messages
    );

    const assistantMessage = {
        role: "assistant",
        content: data.reply,
    };


            setMessages([...updatedMessages, assistantMessage]);
        } catch (error) {
            console.error("AI request error:", error);

            setError(
                error.response?.data?.message ||
                    "Unable to get a response. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-700">
                        CareConnect AI Health Assistant
                    </h1>

                    <p className="text-gray-600 mt-3 max-w-3xl mx-auto">
                        Ask health-related questions, learn first aid, discover
                        safe natural remedies, and receive general wellness
                        guidance.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    <button
                        onClick={() =>
                            selectQuickAction(
                                "I want help understanding my symptoms."
                            )
                        }
                        className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-1 transition"
                    >
                        <span className="text-4xl">🤒</span>

                        <p className="font-semibold mt-3 text-gray-800">
                            Symptoms
                        </p>
                    </button>

                    <button
                        onClick={() =>
                            selectQuickAction(
                                "Suggest safe natural remedies for a common health problem."
                            )
                        }
                        className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-1 transition"
                    >
                        <span className="text-4xl">🌿</span>

                        <p className="font-semibold mt-3 text-gray-800">
                            Natural Remedies
                        </p>
                    </button>

                    <button
                        onClick={() =>
                            selectQuickAction(
                                "I want general information about a medicine."
                            )
                        }
                        className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-1 transition"
                    >
                        <span className="text-4xl">💊</span>

                        <p className="font-semibold mt-3 text-gray-800">
                            Medicines
                        </p>
                    </button>

                    <button
                        onClick={() =>
                            selectQuickAction(
                                "Teach me basic first aid for a common injury."
                            )
                        }
                        className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-1 transition"
                    >
                        <span className="text-4xl">🩹</span>

                        <p className="font-semibold mt-3 text-gray-800">
                            First Aid
                        </p>
                    </button>
                </div>

                <div className="bg-white rounded-2xl shadow-lg mt-8 overflow-hidden">
                    <div className="bg-blue-600 text-white px-6 py-4">
                        <h2 className="text-lg font-semibold">
                            Chat with CareConnect AI
                        </h2>

                        <p className="text-sm text-blue-100 mt-1">
                            General health guidance only
                        </p>
                    </div>

                    <div className="h-[420px] overflow-y-auto p-4 md:p-6 bg-gray-50">
                        {messages.length === 0 && !loading && (
                            <div className="h-full flex flex-col items-center justify-center text-center">
                                <div className="text-5xl">🩺</div>

                                <h3 className="font-semibold text-gray-700 mt-4">
                                    How can I help you today?
                                </h3>

                                <p className="text-gray-500 mt-2 max-w-md">
                                    Choose a quick action above or type your
                                    health question below.
                                </p>
                            </div>
                        )}

                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={`flex mb-4 ${
                                    item.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                <div
                                    className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 whitespace-pre-wrap ${
                                        item.role === "user"
                                            ? "bg-blue-600 text-white rounded-br-sm"
                                            : "bg-white text-gray-800 shadow rounded-bl-sm"
                                    }`}
                                >
                                    <p
                                        className={`text-xs font-semibold mb-1 ${
                                            item.role === "user"
                                                ? "text-blue-100"
                                                : "text-blue-600"
                                        }`}
                                    >
                                        {item.role === "user"
                                            ? "You"
                                            : "CareConnect AI"}
                                    </p>

                                    <p className="leading-relaxed">
                                        {item.content}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="flex justify-start mb-4">
                                <div className="bg-white text-gray-700 shadow rounded-2xl rounded-bl-sm px-4 py-3">
                                    <p className="text-xs font-semibold text-blue-600 mb-1">
                                        CareConnect AI
                                    </p>

                                    <p>Thinking...</p>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-center">
                                {error}
                            </div>
                        )}
                    </div>

                    <div className="border-t bg-white p-4 md:p-5">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={message}
                                onChange={(e) =>
                                    setMessage(e.target.value)
                                }
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        sendMessage();
                                    }
                                }}
                                placeholder="Type your health question..."
                                disabled={loading}
                                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                            />

                            <button
                                onClick={sendMessage}
                                disabled={
                                    loading || message.trim() === ""
                                }
                                className="bg-blue-600 text-white px-5 md:px-7 py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {loading ? "Sending..." : "Send"}
                            </button>
                        </div>

                        <p className="text-xs text-gray-500 text-center mt-3">
                            CareConnect AI provides general information and
                            does not replace professional medical advice.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AIHealthAssistant;