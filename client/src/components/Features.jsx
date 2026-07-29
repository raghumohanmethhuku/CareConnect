import React from "react";
 

function Features() {
  const features = [
    {
      title: "Book Appointments",
      description: "Schedule appointments with doctors in just a few clicks.",
    },
    {
      title: "Find Specialists",
      description: "Search for experienced doctors across multiple specialties.",
    },
    {
      title: "Secure Records",
      description: "Access and manage your medical records safely online.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="shadow-lg rounded-xl p-6 hover:shadow-xl transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;