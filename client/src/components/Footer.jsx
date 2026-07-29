import React from "react";
import { NavLink } from "react-router-dom";
 

function Footer(){
    return(
      <footer className="bg-slate-700 text-white py-12 px-6">
      <div className="grid md:grid-cols-3 gap-10 shadow-md">
      <div className="shadow-lg rounded-xl p-6 hover:shadow-xl transition duration-300">
        <h2 className="text-2xl font-bold text-blue-300">CareConnect</h2>
        <p className="text-white">Making healthcare simple and accessible.</p>
     </div>
     <div>
     <ul className="space-y-2 shadow-lg rounded-xl p-6 hover:shadow-xl transition duration-300">
           <li ><NavLink to="/">Home</NavLink></li>
            <li ><NavLink to="/login">Login</NavLink></li>
           <li ><NavLink to="/register">Register</NavLink></li>
          <li ><NavLink to="/dashboard">Dashboard</NavLink></li>
     </ul>
    </div>
         <div className="shadow-lg rounded-xl p-6 hover:shadow-xl transition duration-300" >
            <h3 className="">Contact Support</h3>
             <p>support@careconnect.com</p>
        </div>
    </div>
    <hr className="my-8 border-gray-700" />

    <p className="text-center text-gray-400">© 2026 CareConnect</p>
</footer>
    )
}

export default Footer