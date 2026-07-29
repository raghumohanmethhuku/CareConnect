import React from "react";


function EmptyState({ icon, title, message, subMessage }) {
    return (
        <div className="flex items-center justify-center min-h-500">
            <div className="bg-white shadow-xl rounded-3xl p-10 text-center max-w-lg w-full">

                <div className="text-7xl mb-6">
                    {icon}
                </div>

                <h2 className="text-3xl font-bold text-gray-800">
                    {title}
                </h2>

                <p className="text-gray-600 mt-4">
                    {message}
                </p>

                <p className="text-gray-500 mt-2">
                    {subMessage}
                </p>

            </div>
        </div>
    );
}

export default EmptyState;