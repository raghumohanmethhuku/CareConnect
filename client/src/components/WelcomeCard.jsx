import React, { useState } from "react";
function WelcomeCard() {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6">
                   <h2 className="text-4xl font-bold text-gray-800">👋 Welcome Back!</h2>

                <div className="mt-4 inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">

                 <div className="w-3 h-3 bg-green-500 rounded-full"></div>System Status : Online</div>

                        <p className="text-gray-500 mt-5 text-lg leading-8">Your safety is our priority.<br />  Stay prepared and connected during emergencies.</p>
                </div>
    );
}

export default WelcomeCard;