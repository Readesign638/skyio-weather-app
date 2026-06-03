// src/Weather.js
import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';

import {
  Search,
  Cpu,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  AlertCircle,
  Calendar,
  MapPin
} from 'lucide-react';

// Standard weather icons everyone knows
import {
  WiDaySunny,         // ☀️ Sunny
  WiCloud,            // ☁️ Cloudy  
  WiRain,             // 🌧️ Rain
  WiSnow,             // ❄️ Snow
  WiThunderstorm,     // ⛈️ Thunderstorm
  WiSprinkle,         // 🌦️ Drizzle
  WiFog,              // 🌫️ Fog
  WiDayCloudy,        // ⛅ Partly Cloudy
  WiNightClear,       // 🌙 Clear Night
  WiNightAltCloudy    // ☁️ Cloudy Night
} from "react-icons/wi";

const API_KEY = 'ba42979a5b3ba1da1ba155798bafbdce';

// ================= WEATHER ICON COMPONENT =================
const WeatherIcon = ({ id, iconCode, size = 64, className = "" }) => {
  const style = { fontSize: size };

  // Thunderstorm ⛈️
  if (id >= 200 && id < 300) {
    return <WiThunderstorm className={`text-yellow-300 ${className}`} style={style} />;
  }
  // Drizzle 🌦️
  if (id >= 300 && id < 400) {
    return <WiSprinkle className={`text-blue-300 ${className}`} style={style} />;
  }
  // Rain 🌧️
  if (id >= 500 && id < 600) {
    return <WiRain className={`text-blue-400 ${className}`} style={style} />;
  }
  // Snow ❄️
  if (id >= 600 && id < 700) {
    return <WiSnow className={`text-cyan-200 ${className}`} style={style} />;
  }
  // Fog 🌫️
  if (id >= 700 && id < 800) {
    return <WiFog className={`text-gray-300 ${className}`} style={style} />;
  }
  // Clear Sky ☀️/🌙
  if (id === 800) {
    return iconCode?.includes("n") 
      ? <WiNightClear className={`text-yellow-200 ${className}`} style={style} />
      : <WiDaySunny className={`text-yellow-300 ${className}`} style={style} />;
  }
  // Clouds ☁️/⛅
  if (id > 800) {
    return iconCode?.includes("n") 
      ? <WiNightAltCloudy className={`text-gray-200 ${className}`} style={style} />
      : <WiDayCloudy className={`text-gray-100 ${className}`} style={style} />;
  }
  // Default
  return <WiCloud className={`text-gray-200 ${className}`} style={style} />;
};

// ================= MAIN COMPONENT =================
export default function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState('metric');

  // Process raw forecast list into discrete, daily intervals
  const processDailyForecast = useCallback((forecastList) => {
    const dailyData = {};
    forecastList.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const hour = date.getHours();
      const dateKey = date.toLocaleDateString();
      if (hour >= 11 && hour <= 14 && !dailyData[dateKey]) {
        dailyData[dateKey] = {
          day: date.toLocaleDateString('en-US', { weekday: 'short' }),
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          temp: item.main.temp,
          humidity: item.main.humidity,
          description: item.weather[0].description,
          icon: item.weather[0].id,
          iconCode: item.weather[0].icon,
          wind: item.wind.speed
        };
      }
    });
    return Object.values(dailyData).slice(0, 5);
  }, []);

  // Memoized fetch helper to satisfy continuous build checks cleanly
  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}&cnt=40`)
      ]);
      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();
      if (weatherRes.ok) {
        setWeather(weatherData);
        setForecast(processDailyForecast(forecastData.list));
      } else {
        setError('Failed to fetch weather data');
      }
    } catch (err) {
      setError('Network error. Please check connection.');
    }
    setLoading(false);
  }, [unit, processDailyForecast]);

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
        () => console.log('Location permission denied')
      );
    }
  }, [fetchWeatherByCoords]);

  const fetchWeather = async (e) => {
    e?.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`);
      const data = await res.json();
      if (res.ok) {
        const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}&cnt=40`);
        const forecastData = await forecastRes.json();
        setWeather(data);
        setForecast(processDailyForecast(forecastData.list));
      } else {
        setError(`City "${city}" not found`);
        setWeather(null);
        setForecast(null);
      }
    } catch (err) {
      setError('Network error.');
    }
    setLoading(false);
  };

  const toggleUnit = () => {
    setUnit(prev => prev === 'metric' ? 'imperial' : 'metric');
    if (weather) {
      fetchWeatherByCoords(weather.coord.lat, weather.coord.lon);
    }
  };

  const getTemp = (temp) => `${Math.round(temp)}${unit === 'metric' ? '°C' : '°F'}`;
  const getWindSpeed = (speed) => unit === 'metric' ? `${Math.round(speed * 3.6)} km/h` : `${Math.round(speed * 2.237)} mph`;

  const pageTitle = weather 
    ? `${weather.name} Weather | ${Math.round(weather.main.temp)}°${unit === 'metric' ? 'C' : 'F'} | SkyCast`
    : 'Weather Dashboard | SkyCast';
  
  const pageDescription = weather
    ? `Current weather in ${weather.name}, ${weather.sys.country}: ${weather.weather[0].description}. ${Math.round(weather.main.temp)}°${unit === 'metric' ? 'C' : 'F'} with ${weather.main.humidity}% humidity. 5-day forecast available.`
    : 'Get real-time weather data and 5-day forecasts for any city worldwide. Accurate, up-to-date weather information.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`weather, forecast, ${weather?.name || ''}, temperature, climate, weather dashboard`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      <div className="max-w-6xl mx-auto w-full">
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Weather Dashboard</h1>
          <p className="text-white/70">Real-time weather data and 5-day forecast</p>
          <div className="w-20 h-1 bg-blue-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* SEARCH */}
        <div className="max-w-xl mx-auto mb-8">
          <form onSubmit={fetchWeather} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              placeholder="Enter city name..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full pl-12 pr-28 py-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-blue-400"
              aria-label="Search for a city"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-blue-500 hover:bg-blue-600 rounded-xl text-white transition-all"
            >
              Search
            </button>
          </form>
        </div>

        {/* ERROR */}
        {error && (
          <div className="max-w-xl mx-auto mb-6 p-4 bg-red-500/20 border border-red-500/40 rounded-xl flex items-center justify-center gap-2 text-red-200">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="text-center py-16">
            <Cpu className="animate-spin text-blue-400 mx-auto mb-4" size={50} />
            <p className="text-white/60">Fetching weather data...</p>
          </div>
        )}

        {/* WEATHER DISPLAY */}
        {weather && !loading && (
          <>
            {/* UNIT TOGGLE */}
            <div className="flex justify-end mb-5">
              <button
                onClick={toggleUnit}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all"
                aria-label={`Switch to ${unit === 'metric' ? 'Fahrenheit' : 'Celsius'}`}
              >
                Switch to {unit === 'metric' ? '°F' : '°C'}
              </button>
            </div>

            {/* MAIN CARD */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-8 mb-8 shadow-2xl">
              <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={18} className="text-blue-400" />
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      {weather.name}, {weather.sys.country}
                    </h2>
                  </div>
                  <p className="capitalize text-white/70 text-lg">
                    {weather.weather[0].description}
                  </p>
                  <div className="text-6xl md:text-7xl font-black text-white mt-4">
                    {getTemp(weather.main.temp)}
                  </div>
                  <p className="text-white/50 mt-2">
                    Feels like {getTemp(weather.main.feels_like)}
                  </p>
                </div>

                <div className="flex justify-center">
                  <WeatherIcon
                    id={weather.weather[0].id}
                    iconCode={weather.weather[0].icon}
                    size={120}
                  />
                </div>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <WeatherStat icon={<Droplets size={18} />} label="Humidity" value={`${weather.main.humidity}%`} />
                <WeatherStat icon={<Wind size={18} />} label="Wind" value={getWindSpeed(weather.wind.speed)} />
                <WeatherStat icon={<Gauge size={18} />} label="Pressure" value={`${weather.main.pressure} hPa`} />
                <WeatherStat icon={<Eye size={18} />} label="Visibility" value={`${(weather.visibility / 1000).toFixed(1)} km`} />
              </div>

              {/* SUN TIMES */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
                <WeatherStat 
                  icon={<Sunrise size={18} />} 
                  label="Sunrise" 
                  value={new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                />
                <WeatherStat 
                  icon={<Sunset size={18} />} 
                  label="Sunset" 
                  value={new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                />
              </div>
            </div>

            {/* FORECAST */}
            {forecast && forecast.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <Calendar size={20} className="text-blue-400" />
                  <h3 className="text-xl md:text-2xl font-bold text-white">5-Day Forecast</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {forecast.map((day, index) => (
                    <ForecastCard key={index} data={day} unit={unit} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* EMPTY STATE */}
        {!weather && !loading && !error && (
          <div className="text-center py-20">
            <WiDaySunny size={64} className="mx-auto text-white/20 mb-4" />
            <p className="text-white/40">Search for a city to see weather information</p>
          </div>
        )}
      </div>
    </>
  );
}

// ================= WEATHER STAT COMPONENT =================
const WeatherStat = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
    <div className="text-blue-400">{icon}</div>
    <div>
      <p className="text-xs text-white/40 uppercase tracking-wider">{label}</p>
      <p className="text-white font-semibold">{value}</p>
    </div>
  </div>
);

// ================= FORECAST CARD COMPONENT =================
const ForecastCard = ({ data, unit }) => {
  const unitSymbol = unit === 'metric' ? '°C' : '°F';

  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-4 text-center hover:bg-white/20 transition-all hover:scale-105 transform">
      <p className="text-white font-bold text-lg">{data.day}</p>
      <p className="text-white/40 text-xs mb-3">{data.date}</p>
      <div className="flex justify-center">
        <WeatherIcon id={data.icon} iconCode={data.iconCode} size={50} />
      </div>
      <p className="text-2xl font-bold text-white mt-2">{Math.round(data.temp)}{unitSymbol}</p>
      <p className="text-white/50 text-xs capitalize mt-2 truncate">{data.description}</p>
      <div className="flex justify-between mt-3 pt-2 border-t border-white/10 text-xs">
        <div className="flex items-center gap-1 text-white/60">
          <Droplets size={10} className="text-blue-400" />
          {data.humidity}%
        </div>
        <div className="flex items-center gap-1 text-white/60">
          <Wind size={10} className="text-blue-400" />
          {Math.round(data.wind * 3.6)} km/h
        </div>
      </div>
    </div>
  );
};