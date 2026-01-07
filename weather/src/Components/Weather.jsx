import { useEffect, useState } from "react";

export default function Weather() {
  const [inputCity, setInputCity] = useState("");
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState({});

  useEffect(() => {
    if (city) {
      fetch(`https://p2pclouds.up.railway.app/v1/learn/weather?city=${city}`)
        .then((res) => res.json())
        .then((data) => setWeather(data))
        .catch((err) => console.log("Error fetching data"));
    }
  }, [city]);

  return (
    // Background Image Setup
    <section 
      className="w-full h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500&q=80')` }}
    >
      {/* Dark Overlay taaki text saaf dikhe */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main Glassmorphism Box */}
      <div className="relative z-10 w-[350px] bg-white/10 backdrop-blur-xl p-8 rounded-[30px] text-center text-white border border-white/20 shadow-2xl space-y-6">
        
        <h1 className="text-3xl font-bold tracking-tight">Weather App</h1>

        {/* Input Field Styling */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Search City..."
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            className="w-full h-12 px-5 rounded-2xl bg-white/20 border border-white/10 text-white placeholder:text-gray-300 outline-none focus:bg-white/30 transition-all"
          />

          <button
            onClick={() => setCity(inputCity)}
            className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl cursor-pointer transition-all active:scale-95 shadow-lg"
          >
            Check Weather
          </button>
        </div>

        {/* Result Section */}
        {weather?.location ? (
          <div className="mt-6 animate-in fade-in zoom-in duration-500">
            <h2 className="text-3xl font-semibold">{weather?.location?.name}</h2>
            
            <div className="text-7xl font-bold my-4">
              {Math.round(weather?.current?.temp_c)}°C
            </div>

            <p className="text-xl font-medium bg-black/20 py-2 rounded-full inline-block px-6 border border-white/5 capitalize">
              {weather?.current?.condition?.text}
            </p>

            {/* Extra details logic same rakhi hai */}
            <div className="grid grid-cols-2 gap-4 mt-6">
               <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                  <p className="text-[10px] uppercase text-gray-300 font-bold">Humidity</p>
                  <p className="text-lg font-bold">{weather?.current?.humidity}%</p>
               </div>
               <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                  <p className="text-[10px] uppercase text-gray-300 font-bold">Wind</p>
                  <p className="text-lg font-bold">{weather?.current?.wind_kph} km/h</p>
               </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-300 italic pt-4">Search a city to see weather</p>
        )}
      </div>
    </section>
  );
}