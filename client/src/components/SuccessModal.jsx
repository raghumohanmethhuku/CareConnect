import React from "react";

function SuccessModal() {

    return (

        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

            <div className="bg-white rounded-3xl shadow-2xl w-420 p-10 text-center">

                <div className="text-7xl">

                    ✅

                </div>

                <h2 className="text-3xl font-bold text-green-600 mt-5">

                    SOS Sent Successfully

                </h2>

                <p className="text-gray-600 mt-5">

                    Your emergency request has been sent.

                </p>

                <p className="text-sm text-gray-500 mt-6">

                    Redirecting...

                </p>

            </div>

        </div>

    );

}

export default SuccessModal;