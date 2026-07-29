import React from "react";


function HospitalCard({ hospital, openDirections }) {
    return (
        <div
            className="
            bg-white
            rounded-2xl
            border
            border-gray-200
            shadow-md
            hover:shadow-xl
            hover:border-blue-500
            hover:-translate-y-1
            transition-all
            duration-300
            p-6
            "
        >
            <h2 className="text-xl font-bold text-gray-800">
                🏥 {hospital.tags?.name || "Unknown Hospital"}
            </h2>

            <p className="text-gray-500 mt-3">
                📍 {hospital.distance} km away
            </p>

            <hr className="my-5 border-gray-200" />

            <button
                onClick={() =>
                    openDirections(hospital.lat, hospital.lon)
                }
                className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                font-semibold
                py-3
                rounded-xl
                transition-all
                duration-300
                hover:shadow-lg
                "
            >
                🧭 Get Directions →
            </button>
        </div>
    );
}

export default HospitalCard;