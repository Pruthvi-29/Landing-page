import React, { useState } from "react";

export default function EVSavingsChart() {
  const [distance, setDistance] = useState(30);

  // Mock savings based on distance (you can replace with actual formula)
  const monthlySavings = Math.round((distance * 2.5) / 10) * 10;
  const annualSavings = monthlySavings * 12;

  return (
    <section className="bg-[#eaf5f1] text-[#1a3c34] py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Text Block */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Buying an EV is money in the bank.</h2>
          <p className="text-gray-700 text-lg mb-6">Don't believe us? Calculate for yourself.</p>

          <div className="flex gap-8 mb-6">
            <div>
              <p className="text-green-600 text-2xl font-bold">₹{annualSavings.toLocaleString()}</p>
              <p className="text-gray-600">Annual Savings</p>
            </div>
            <div>
              <p className="text-green-600 text-2xl font-bold">₹{monthlySavings.toLocaleString()}</p>
              <p className="text-gray-600">Monthly Savings</p>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-6">
            *Estimated total cost includes EMI, maintenance, and running costs.
            Calculated with a daily distance of <strong>{distance} km</strong>.
          </p>

          <button className="text-green-600 font-medium hover:underline">
            Talk to our Experts →
          </button>
        </div>

        {/* Right Chart Block */}
        <div>
          <div className="flex justify-between mb-3 text-sm text-gray-600">
            <span>15 Km</span>
            <span>100 Km</span>
          </div>
          <input
            type="range"
            min={15}
            max={100}
            value={distance}
            onChange={(e) => setDistance(parseInt(e.target.value))}
            className="w-full mb-8"
          />

          {/* Bar Chart */}
          <div className="grid grid-cols-2 gap-8 text-center">
            {/* ICE Scooter */}
            <div>
              <div className="h-64 relative flex items-end justify-center">
                <div className="w-12 bg-[#142524] h-[80%] z-10"></div>
                <div className="absolute bottom-0 w-12 h-[30%] bg-blue-400 z-20 opacity-70"></div>
                <div className="absolute bottom-0 w-12 h-[50%] bg-indigo-200 z-30 opacity-50"></div>
              </div>
              <p className="mt-2">ICE Scooter</p>
            </div>

            {/* EV */}
            <div>
              <div className="h-64 relative flex items-end justify-center">
                <div className="w-12 bg-[#142524] h-[60%] z-10"></div>
                <div className="absolute bottom-0 w-12 h-[10%] bg-purple-100 z-20 opacity-70"></div>
                <div className="absolute bottom-0 w-12 h-[30%] bg-green-500 z-30"></div>
              </div>
              <p className="mt-2">MSR Nova X</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
