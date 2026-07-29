import React from "react";

function LoadingScreen() {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-white flex items-center justify-center">
            <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
                <div className="text-6xl animate-bounce">
                    🏥
                </div>

                <h2 className="text-2xl font-bold text-blue-700 mt-6">
                    Finding Nearby Hospitals
                </h2>

                <p className="text-gray-500 mt-3">
                    Please wait while we fetch your location...
                </p>
            </div>
        </div>
    );
}

export default LoadingScreen;