import React from "react";

// EVVariantComparison.jsx
// Default-exported React component. Uses Tailwind CSS for styling.
// - Displays variant images (horizontal scroll carousel) above
// - Shows a responsive comparison table of attributes
// - Accepts a `variants` prop; falls back to `sampleVariants`

const sampleVariants = [
  {
    id: "v1",
    name: "Model 1",
    image: "images/ola_s1pro_gen3_web_image_v2.png",
    peakPower: "13 kW",
    topSpeed: "141 km/h",
    accel: "2.1 sec",
    range: "320 km",
    charging: "7 hrs",
    modes: "Hyper, Sports, Normal & Eco",
  },
  {
    id: "v2",
    name: "Model 2",
    image: "images/ola_s1x_plus_gen3_web_image_v2.png",
    peakPower: "13 kW",
    topSpeed: "128 km/h",
    accel: "2.3 sec",
    range: "242 km",
    charging: "4 hrs 50 mins",
    modes: "Hyper, Sports, Normal & Eco",
  },
  {
    id: "v3",
    name: "Model 3",
    image: "images/ola_s1x_gen3_web_image_v2 (1).png",
    peakPower: "11 kW",
    topSpeed: "125 km/h",
    accel: "2.7 sec",
    range: "242 km",
    charging: "4 hrs 50 mins",
    modes: "Hyper, Sports, Normal & Eco",
  },
];

export default function EVVariantComparison({ variants = sampleVariants }) {
  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-800">
          Variant Comparison
        </h2>
        <p className="text-sm text-slate-500">Compare specs and pick your variant</p>
      </div>

      {/* Variant images carousel / selector */}
      <div className="mb-8">
        <div className="relative">
          <div className="overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-4 py-2">
            {variants.map((v) => (
              <div
                key={v.id}
                className="snap-center min-w-[320px] md:min-w-[420px] rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-300"
              >
                <img
                  src={v.image}
                  alt={v.name}
                  className="w-full h-44 md:h-64 object-cover"
                />
                <div className="p-4 bg-white">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-lg text-slate-800">{v.name}</h3>
                    <span className="text-sm text-slate-500">{v.peakPower}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{v.topSpeed} • {v.range} range</p>
                </div>
              </div>
            ))}
          </div>

          {/* subtle left/right shadow indicators for large screens */}
          <div className="hidden md:block pointer-events-none absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white/80 to-transparent" />
          <div className="hidden md:block pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white/80 to-transparent" />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Tip: on smaller screens, swipe the images. On desktop, use the horizontal scrollbar or hover to scale.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
        <table className="min-w-full table-auto text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-5 text-slate-600 text-sm font-medium">Attribute</th>
              {variants.map((v) => (
                <th key={v.id} className="px-6 py-5 text-slate-700 text-sm font-semibold text-center">
                  {v.name}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-6 py-6 text-slate-600 text-sm">Peak Power</td>
              {variants.map((v) => (
                <td key={v.id} className="px-6 py-6 text-center font-medium text-slate-800">{v.peakPower}</td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-6 text-slate-600 text-sm">Top Speed</td>
              {variants.map((v) => (
                <td key={v.id} className="px-6 py-6 text-center text-slate-800">{v.topSpeed}</td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-6 text-slate-600 text-sm">Acceleration (0–40 km/h)</td>
              {variants.map((v) => (
                <td key={v.id} className="px-6 py-6 text-center text-slate-800">{v.accel}</td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-6 text-slate-600 text-sm">Range (IDC)</td>
              {variants.map((v) => (
                <td key={v.id} className="px-6 py-6 text-center text-slate-800">{v.range}</td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-6 text-slate-600 text-sm">Charging Time (0–80%)</td>
              {variants.map((v) => (
                <td key={v.id} className="px-6 py-6 text-center text-slate-800">{v.charging}</td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-6 text-slate-600 text-sm">Modes</td>
              {variants.map((v) => (
                <td key={v.id} className="px-6 py-6 text-center text-slate-800">{v.modes}</td>
              ))}
            </tr>

            {/* Bonus: Quick recommendation row */}
            <tr>
              <td className="px-6 py-6 text-slate-600 text-sm">Recommendation</td>
              {variants.map((v) => (
                <td key={v.id} className="px-6 py-6 text-center">
                  <RecommendationBadge variant={v} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Small footer */}
      <div className="mt-6 text-sm text-slate-500">
        * Values are illustrative. Replace `variants` prop with your real data (images + attributes).
      </div>
    </div>
  );
}

function RecommendationBadge({ variant }) {
  // Simple heuristic for demo: prefer higher range, then faster accel
  const rangeNum = parseInt((variant.range || "0").replace(/[^0-9]/g, ""), 10) || 0;
  const accelNum = parseFloat((variant.accel || "").replace(/[^0-9.]/g, "")) || 999;

  let label = "Balanced";
  if (rangeNum >= 300) label = "Long Range";
  else if (accelNum <= 2.2) label = "Performance";

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-800 text-sm font-medium">
      {label}
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}
