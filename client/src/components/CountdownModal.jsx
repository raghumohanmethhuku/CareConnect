import React from "react";
function CountdownModal({

    countdown,

    onCancel

}) {

    return (

        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

            <div className="bg-white rounded-3xl shadow-2xl w-430px p-10 text-center">

                <div className="text-7xl animate-pulse">

                    🚨

                </div>

                <h2 className="text-3xl font-bold text-red-600 mt-5">

                    Sending SOS

                </h2>

                <p className="mt-4 text-gray-600">

                    Sending emergency request in

                </p>

                <div className="text-8xl font-bold text-red-600 mt-5">

                    {countdown}

                </div>

                <button

                    onClick={onCancel}

                    className="
                    mt-8
                    bg-gray-700
                    hover:bg-gray-800
                    text-white
                    px-8
                    py-3
                    rounded-xl
                    transition
                    "

                >

                    Cancel Request

                </button>

            </div>

        </div>

    );

}

export default CountdownModal;