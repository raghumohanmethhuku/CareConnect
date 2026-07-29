import React from "react";
import { useNavigate } from "react-router-dom";

function ServiceCard({ icon, title, description,iconbg,path}) {
    const navigate=useNavigate()
    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer border border-gray-100">

            <div className={`${iconbg} w-20 h-20 rounded-full flex items-center justify-center text-4xl mx-auto`}>
                {icon}
            </div>

            <h3 className="text-xl font-bold text-center mt-4">
                {title}
            </h3>

            <p className="text-gray-500 text-center mt-3">
                {description}
            </p>
            <button onClick={()=>navigate(path)} className="mt-6 w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">Explore →</button>

        </div>
    );
}

export default ServiceCard;