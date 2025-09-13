import React from "react";

const scooters = [
  {
    name: "Nova X",
    range: "120 km",
    price: "₹3,499/month",
    upfront: "₹1,09,999",
    image: "/images/ola_s1pro_gen3_web_image_v2.png", // Replace with real path
  },
  {
    name: "Comet S",
    range: "90 km",
    price: "₹2,999/month",
    upfront: "₹89,999",
    image: "/images/ola_s1x_gen3_web_image_v2 (1).png",
  },
  {
    name: "E-Trek",
    range: "160 km",
    price: "₹4,199/month",
    upfront: "₹1,29,999",
    image: "/images/ola_s1x_plus_gen3_web_image_v2 - Copy.png",
  },
];

export default function ScooterVariants() {
  return (
    <section className="bg-[#0a0a0a] text-white py-20 px-6">
      <h2 className="text-3xl font-semibold text-center mb-12">Variants</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {scooters.map((scooter, idx) => (
          <div
            key={idx}
            className="bg-[#1a1a1a] rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-[1.02] transition-transform duration-300"
          >
            <img
              src={scooter.image}
              alt={scooter.name}
              className="w-full h-48 object-contain mb-4"
            />
            <h3 className="text-xl font-semibold mb-1">{scooter.name}</h3>
            <p className="text-gray-300 mb-1">Range: {scooter.range}</p>
            <p className="text-[#10ffb9] font-semibold text-lg">
              {scooter.price}
            </p>
            <p className="text-sm text-gray-400 mb-4">or {scooter.upfront}</p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 transition">
                Explore
              </button>
              <button className="px-4 py-2 bg-[#10ffb9] text-black rounded hover:bg-[#0fe0a2] transition">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
