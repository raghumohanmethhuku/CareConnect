import React from "react";
 

function Hero(){
  return (
    <section className="py-20 px-6 text-center bg-blue-50 min-h-screen">
      <h1  className="text-5xl font-bold text-gray-800">Quality Healthcare at Your Fingertips</h1>

      <p className="mt-6 text-lg  text-gray-600 max-w-2xl mx-auto">
        Connect with trusted doctors, book appointments,and manage your healthcare online.
      </p>

      <div className=" flex justify-center gap-4 mt-10">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">Get Started</button>
        <button className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-100 transition">Learn More</button>
      </div>
     </section>
    )
}

export default Hero