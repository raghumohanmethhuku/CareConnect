import React, {useState} from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Location()
 {
    const [latitude,setLatitude] = useState('');
    const [longitude,setLongitude] = useState('');
    const getLocation=()=>{
        navigator.geolocation.getCurrentPosition(
           (position)=>{
                setLatitude(position.coords.latitude);
                 setLongitude(position.coords.longitude);


           },
           (error)=>
           {
               alert("Location permission denied!");
           }

           )
        
    }

    return(
        <>
        <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-red-100 py-10 px-4">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8">

        {/* Heading */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-blue-600">
            📍 Live Location
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            View your current location during emergencies.
          </p>

        </div>

        <div className="flex justify-center mb-8">

          <button
            onClick={getLocation}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition duration-300"
          >
            📍 Get Current Location
          </button>

        </div>


        {latitude && longitude && (

          <div className="bg-blue-50 border border-blue-100 rounded-xl shadow-md p-6 mb-8">

            <h2 className="text-xl font-semibold text-blue-600 mb-4">
              📌 Current Coordinates
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <p className="text-gray-500 font-medium">Latitude</p>
                <p className="text-lg font-semibold">
                  {latitude}
                </p>
              </div>

              <div>
                <p className="text-gray-500 font-medium">Longitude</p>
                <p className="text-lg font-semibold">
                  {longitude}
                </p>
              </div>

            </div>

          </div>

        )}

        {latitude && longitude && (

          <div>

            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              🗺️ Your Current Location
            </h2>

            <div className="rounded-xl overflow-hidden shadow-xl border border-gray-200">

              <MapContainer
                center={[latitude, longitude]}
                zoom={15}
                style={{
                  height: "500px",
                  width: "100%",
                }}
              >

                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker position={[latitude, longitude]}>

                  <Popup>
                    📍 You are here
                  </Popup>

                </Marker>

              </MapContainer>

            </div>

          </div>

        )}

        {/* Bottom Buttons */}

        {latitude && longitude && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">

            <button
              className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition duration-300"
            >
              📤 Share Location
            </button>

            <button
              className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition duration-300"
            >
              🚑 Use for SOS
            </button>

          </div>

        )}

      </div>

    </div>
        </>

    )
}
export default Location;