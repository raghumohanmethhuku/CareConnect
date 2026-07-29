import { useState, useEffect } from "react";
import { getHomeData } from "./services/api";
import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Location from "./pages/Location";
import Hospitals from "./pages/Hospitals";
import SOS from "./pages/SOS";
import AIHealthAssistant from "./pages/AIHealthAssistant";
import EmergencyContacts from "./pages/EmergencyContacts";

function App() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        const loadData = async () => {
            const data = await getHomeData();
            setMessage(data.message);
        };

        loadData();
    }, []);

    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/auth/register"
                    element={<Register />}
                />

                <Route
                    path="/auth/login"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/location"
                    element={
                        <ProtectedRoute>
                            <Location />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/hospitals"
                    element={
                        <ProtectedRoute>
                            <Hospitals />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/sos"
                    element={
                        <ProtectedRoute>
                            <SOS />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/ai-health-assistant"
                    element={
                        <ProtectedRoute>
                            <AIHealthAssistant />
                        </ProtectedRoute>
                    }
                />
                <Route
                      path="/emergency-contacts"
                          element={
                           <ProtectedRoute>
                              <EmergencyContacts />
                          </ProtectedRoute>
                       }
                  />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}

export default App;