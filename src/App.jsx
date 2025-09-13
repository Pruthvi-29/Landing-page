import React, {useState} from 'react';
import Showroom from './components/Showroom.jsx';
import LottieShow from './components/LottieShow.jsx';
import Pseudo3D from './components/Pseudo3D.jsx';
import ScooterVariants from "./components/ScooterVariants";
import EVSavingsChart from "./components/EVSavingsChart";
import EVVariantComparison from './components/EVVariantComparison.jsx';

export default function App(){
  const [mode, setMode] = useState('showroom'); // showroom | lottie | pseudo
  return (
    <div className="min-h-screen text-white bg-gradient-to-b from-slate-900 via-zinc-900 to-gray-900">
      <header className="py-8">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">MSR Groups — EV Scooters</h1>
          <nav className="flex gap-3">
            <button onClick={()=>setMode('showroom')} className={"px-4 py-2 rounded "+(mode==='showroom'?'bg-white/10':'bg-white/5')}>Showroom</button>
            <button onClick={()=>setMode('lottie')} className={"px-4 py-2 rounded "+(mode==='lottie'?'bg-white/10':'bg-white/5')}>Models</button>
            <button onClick={()=>setMode('pseudo')} className={"px-4 py-2 rounded "+(mode==='pseudo'?'bg-white/10':'bg-white/5')}>Charging Stations</button>
          </nav>
        </div>
      </header>

      {/* Hero Stage */}
      <section className="container mx-auto px-6 text-center">
  {/* Title + tagline */}
  <h2 className="text-4xl font-extrabold">Flagship Launch — MSR Nova X</h2>
  <p className="text-slate-300 mt-2">
    REINVENTING PERFORMANCE BENCHMARKS
  </p>

  {/* Vehicle showcase centered */}
  <div className="relative mt-10 w-full h-[500px] flex items-center justify-center">
    {/* Spotlight + smoke already handled inside the component */}
    {mode === "showroom" && <Showroom />}
    {mode === "lottie" && <LottieShow />}
    {mode === "pseudo" && <Pseudo3D />}
  </div>
</section>

      {/* Variants + Comparison (simpler) */}
      <ScooterVariants />
      <EVSavingsChart />
      <EVVariantComparison/>

      <footer className="py-8 text-center text-slate-400">© {new Date().getFullYear()} MSR Groups</footer>
    </div>
  )
}
