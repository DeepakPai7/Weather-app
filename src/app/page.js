
"use client";

import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [results, setResults] = useState([]);
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchCity(e) {
    e.preventDefault();

    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);
    setResults([]);

    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(city)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Search failed");
      }

      setResults(data);

      if (data.length === 0) {
        setError("No cities found.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function getWeather(item) {
    setWeatherLoading(true);
    setWeather(null);
    setError("");

    try {
      const location = `${item.lat},${item.lon}`;

      const response = await fetch(
        `/api/weather?q=${encodeURIComponent(location)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Weather fetch failed");
      }

      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setWeatherLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center p-6 md:p-10">

      <h1 className="text-4xl font-bold mb-3">
        Weather App
      </h1>

      <p className="text-slate-400 mb-8">
        Search any city to check its weather
      </p>

      {/* Search Form */}

      <form
        onSubmit={searchCity}
        className="flex gap-2 w-full max-w-lg"
      >
        <input
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 p-3 rounded-lg text-white outline-white"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && (
        <p className="mt-5 text-red-400">{error}</p>
      )}

      {/* Search Results */}

      <div className="mt-8 w-full max-w-lg space-y-3">

        {results.map((item) => (
          <button
            key={`${item.lat}-${item.lon}`}
            onClick={() => getWeather(item)}
            className="bg-slate-800 p-4 rounded-lg w-full text-left hover:bg-slate-700 transition"
          >
            <h2 className="text-lg font-semibold">
              {item.name}
            </h2>

            <p className="text-slate-400 text-sm">
              {item.region}, {item.country}
            </p>
          </button>
        ))}

      </div>

      {/* Weather Loading */}

      {weatherLoading && (
        <p className="mt-8 text-blue-400">
          Fetching weather...
        </p>
      )}

      {/* Weather Details */}

      {weather && (
        <div className="mt-10 bg-slate-800 rounded-2xl p-6 w-full max-w-lg">

          <h2 className="text-2xl font-bold">
            {weather.location.name}
          </h2>

          <p className="text-slate-400">
            {weather.location.region}, {weather.location.country}
          </p>

          <div className="flex items-center justify-between mt-6">

            <div>
              <h1 className="text-6xl font-bold">
                {weather.current.temp_c}°C
              </h1>

              <p className="text-slate-300 mt-2">
                {weather.current.condition.text}
              </p>
            </div>

            <img
              src={`https:${weather.current.condition.icon}`}
              alt={weather.current.condition.text}
              className="w-24 h-24"
            />

          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">

            <div className="bg-slate-700 p-4 rounded-xl">
              <p className="text-slate-400 text-sm">
                Humidity
              </p>
              <h3 className="text-xl font-semibold">
                {weather.current.humidity}%
              </h3>
            </div>

            <div className="bg-slate-700 p-4 rounded-xl">
              <p className="text-slate-400 text-sm">
                Wind Speed
              </p>
              <h3 className="text-xl font-semibold">
                {weather.current.wind_kph} km/h
              </h3>
            </div>

            <div className="bg-slate-700 p-4 rounded-xl">
              <p className="text-slate-400 text-sm">
                Feels Like
              </p>
              <h3 className="text-xl font-semibold">
                {weather.current.feelslike_c}°C
              </h3>
            </div>

            <div className="bg-slate-700 p-4 rounded-xl">
              <p className="text-slate-400 text-sm">
                UV Index
              </p>
              <h3 className="text-xl font-semibold">
                {weather.current.uv}
              </h3>
            </div>

          </div>

          <p className="text-xs text-slate-500 mt-6">
            Last updated: {weather.current.last_updated}
          </p>

        </div>
      )}

    </main>
  );
}
