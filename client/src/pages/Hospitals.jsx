import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker,Popup} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import LoadingScreen from "../components/LoadingScreen";
import EmptyState from "../components/EmptyState";
import HospitalCard from "../components/HospitalCard";

import getCurrentLocation from "../utils/getCurrentLocation";
import { getNearbyHospitals } from "../services/getNearByHospitalService";
import calculateDistance from "../utils/calculateDistance";

function Hospitals() {
  const [loading, setLoading] = useState(true);

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    fetchLocation();
  }, []);

  const fetchLocation = async () => {
    try {
      const position = await getCurrentLocation();

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      setLatitude(lat);
      setLongitude(lon);

      const hospitalData = await getNearbyHospitals(lat, lon);

      const hospitalsWithDistance = hospitalData.map((hospital) => {
        const distance = calculateDistance(
          lat,
          lon,
          hospital.lat,
          hospital.lon
        );

        return {
          ...hospital,
          distance,
        };
      });

      hospitalsWithDistance.sort(
        (a, b) => a.distance - b.distance
      );

      setHospitals(hospitalsWithDistance);
    } catch (error) {
      console.log(error);

      alert(
        "Unable to fetch nearby hospitals. Please allow location access and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const openDirections = (lat, lon) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;

    window.open(url, "_blank");
  };

  if (loading) {
    return <LoadingScreen />;
  }

  if (hospitals.length === 0) {
    return (
      <EmptyState
        icon="🏥"
        title="No Nearby Hospitals Found"
        message="We couldn't find any hospitals near your current location."
        subMessage="Please move to another location and try again."
      />
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-blue-700">
          Nearby Hospitals
        </h1>

        <p className="text-gray-600 mt-2">
          Find hospitals around your current location.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

          {/* Left Side */}

          <div className="lg:col-span-1">

            <div className="hospital-scroll max-h-650 overflow-y-auto pr-2 space-y-5">

              {hospitals.map((hospital) => (

                <HospitalCard
                  key={`${hospital.lat}-${hospital.lon}`}
                  hospital={hospital}
                  openDirections={openDirections}
                />

              ))}

            </div>

          </div>

          {/* Right Side */}

          <div className="lg:col-span-2">

            <div className="rounded-2xl overflow-hidden shadow-xl">

              <MapContainer
                center={[latitude, longitude]}
                zoom={13}
                className="h-650 w-full"
              >

                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* User Marker */}

                <Marker position={[latitude, longitude]}>

                  <Popup>

                    <div className="text-center">

                      <h3 className="font-bold text-blue-700">
                        📍 Your Location
                      </h3>

                      <p className="mt-2">
                        Current Position
                      </p>

                    </div>

                  </Popup>

                </Marker>
                                {/* Hospital Markers */}

                {hospitals.map((hospital) => (

                  <Marker
                    key={`${hospital.lat}-${hospital.lon}`}
                    position={[
                      hospital.lat,
                      hospital.lon,
                    ]}
                    eventHandlers={{mouseover: (event) => {
                          event.target.openPopup();
                                     },
                           mouseout: (event) => {
                           event.target.closePopup();
                                  },
                              }}
                  >

                    <Popup  maxWidth={260}>

                      <div className="w-56">

                        <h3 className="font-bold text-blue-700 text-lg">
                          🏥 {hospital.tags?.name || "Unknown Hospital"}
                        </h3>

                        <p className="mt-2 text-gray-700">
                          📍 {hospital.distance} km away
                        </p>

                        <button
                          onClick={() =>
                            openDirections(
                              hospital.lat,
                              hospital.lon
                            )
                          }
                          className="
                          mt-4
                          w-full
                          bg-blue-600
                          hover:bg-blue-700
                          text-white
                          py-2
                          rounded-lg
                          transition
                          "
                        >
                          🧭 Get Directions →
                        </button>

                      </div>

                    </Popup>

                  </Marker>

                ))}

              </MapContainer>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Hospitals;