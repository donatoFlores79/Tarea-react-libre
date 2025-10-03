"use client";

import { useState } from "react";

interface IWeatherData {
  name: string;
  weather: { description: string }[];
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
}


export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<IWeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY; 


  const getWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );
      if (!res.ok) throw new Error("Ciudad no encontrada");
      const data = await res.json();
      setWeather(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error desconocido");
      }
      setWeather(null);
    }

  };


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    getWeather();
  };


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-indigo-600 p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Clima en tiempo real</h1>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Escribe una ciudad..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-2 rounded text-black border-2 border-blue-700"
        />
        <button
          type="submit"
          className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded"
        >
          Buscar
        </button>
      </form>


      {loading && <p>Cargando...</p>}
      {error && <p className="text-red-300">⚠️ {error}</p>}


      {weather && (
        <div className="bg-white/20 p-6 rounded-xl shadow-md text-center">
          <h2 className="text-2xl font-semibold mb-2">{weather.name}</h2>
          <p className="text-lg">{weather.weather[0].description}</p>
          <p className="text-4xl font-bold">{weather.main.temp}°C</p>
          <p>Sensación térmica: {weather.main.feels_like}°C</p>
          <p>Humedad: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}
