import React from "react";

import { useNavigate } from "react-router-dom";

function SOSCard() {

    const navigate = useNavigate();

    return (

        <div className="bg-linear-to-br from-red-500 to-red-700 rounded-2xl shadow-xl p-8 mt-8 text-center">

            <h2 className="text-3xl font-bold text-white">
                🚨 Emergency SOS
            </h2>

            <p className="text-red-100 mt-4 text-lg leading-8">

                In case of an emergency,
                press the button below.

                <br /><br />

                Your live location will be shared
                after a 5 second safety countdown.

            </p>

            <button

                onClick={() => navigate("/sos")}

                className="
                mt-8
                bg-white
                text-red-600
                font-bold
                px-10
                py-4
                rounded-xl
                hover:scale-105
                active:scale-95
                transition-all
                duration-300
                shadow-lg
                "

            >

                🚨 SEND SOS

            </button>

        </div>

    );

}

export default SOSCard;