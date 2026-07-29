import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import CountdownModal from "../components/CountdownModal";
import SuccessModal from "../components/SuccessModal";

import getCurrentLocation from "../utils/getCurrentLocation";
import sendSOSService from "../services/sendSOSService";
import { getEmergencyContacts } from "../services/emergencyContactService";

function SOS() {
    const navigate = useNavigate();

    const [countdown, setCountdown] = useState(5);

    // Possible values:
    // countdown, sending, success
    const [status, setStatus] = useState("countdown");

    // Prevent the SOS request from being sent twice.
    const requestStarted = useRef(false);

    const handleCancelCountdown = () => {
        navigate("/dashboard");
    };
    const notifyEmergencyContacts = async (latitude, longitude) => {
    const response = await getEmergencyContacts();

    const contacts = response.contacts || [];

    if (contacts.length === 0) {
        alert("SOS was saved, but no emergency contacts were found.");
        return;
    }

    const phoneNumbers = contacts.map((contact) => contact.phone);

    const recipients = phoneNumbers.join(",");

    const locationLink =
        `https://maps.google.com/?q=${latitude},${longitude}`;

    const message =
        `Emergency! I need immediate help.\n\n` +
        `My current location:\n${locationLink}\n\n` +
        `Please contact me immediately.`;

    const smsLink =
        `sms:${recipients}?body=${encodeURIComponent(message)}`;

    window.location.href = smsLink;
};

    const handleSOSSent = async () => {
        try {
            setStatus("sending");

            const position = await getCurrentLocation();

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            await sendSOSService({
                latitude,
                longitude,
            });
               await notifyEmergencyContacts(latitude, longitude);

            setStatus("success");

            setTimeout(() => {
                navigate("/dashboard");
            }, 3000);
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Unable to send SOS. Please try again."
            );

            navigate("/dashboard");
        }
    };

    useEffect(() => {
        if (status !== "countdown") {
            return;
        }

        // Countdown finished.
        if (countdown === 0) {
            if (!requestStarted.current) {
                requestStarted.current = true;
                handleSOSSent();
            }

            return;
        }

        const timer = setTimeout(() => {
            setCountdown((previous) => previous - 1);
        }, 1000);

        return () => {
            clearTimeout(timer);
        };
    }, [countdown, status]);

    return (
        <div className="min-h-screen bg-linear-to-br from-red-50 to-white flex items-center justify-center px-4">

            <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8 md:p-10 text-center">

                <div className="text-7xl">
                    🚨
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-red-600 mt-5">
                    Emergency SOS
                </h1>

                {status === "countdown" && (
                    <p className="text-gray-600 mt-6 leading-8">
                        Your emergency request is being prepared.

                        <br />
                        <br />

                        You have{" "}
                        <span className="font-bold text-red-600">
                            5 seconds
                        </span>{" "}
                        to cancel the request.
                    </p>
                )}

                {status === "sending" && (
                    <div className="mt-8">
                        <div className="w-12 h-12 mx-auto border-4 border-red-200 border-t-red-600 rounded-full animate-spin" />

                        <h2 className="text-xl font-bold text-red-600 mt-5">
                            Sending Emergency Request
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Getting your location and sending the SOS...
                        </p>
                    </div>
                )}

            </div>

            {status === "countdown" && (
                <CountdownModal
                    countdown={countdown}
                    onCancel={handleCancelCountdown}
                />
            )}

            {status === "success" && (
                <SuccessModal />
            )}

        </div>
    );
}

export default SOS;