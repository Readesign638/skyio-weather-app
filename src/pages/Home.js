// src/pages/Home.js
import React, { useState, useEffect, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  Cloud, Wind, ArrowRight, MapPin, Award, 
  Search, Eye, Droplets, Gauge, AlertCircle, Cpu,
  Sunrise, Sunset, Thermometer
} from 'lucide-react';
import {
  WiDaySunny, WiRain, WiSnow, WiThunderstorm,
  WiSprinkle, WiFog, WiDayCloudy, WiNightClear,
  WiNightAltCloudy, WiCloudy
} from "react-icons/wi";

const API_KEY = 'ba42979a5b3ba1da1ba155798bafbdce';

const BACKGROUNDS = {
  Clear: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1920&q=80',
  Clouds: 'https://images.unsplash.com/photo-1483977399921-6cf3810ff55a?auto=format&fit=crop&w=1920&q=80',
  Rain: 'https://images.unsplash.com/photo-1534274988757-a28bf1f539cf?auto=format&fit=crop&w=1920&q=80',
  Thunderstorm: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=1920&q=80',
  Snow: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?auto=format&fit=crop&w=1920&q=80',
  Default: 'https://images.unsplash.com/photo-1516912481808-34061f8bc03c?auto=format&fit=crop&w=1920&q=80'
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const weatherCache = new Map();

// Optimized Weather Icon Component
const WeatherIcon = memo(({ id, iconCode, size = 48, className = "" }) => {
  const style = { fontSize: size };
  const isNight = iconCode?.includes("n");
  
  const iconMap = {
    thunderstorm: <WiThunderstorm className={`text-indigo-200 ${className}`} style={style} />,
    drizzle: <WiSprinkle className={`text-indigo-200 ${className}`} style={style} />,
    rain: <WiRain className={`text-indigo-200 ${className}`} style={style} />,
    snow: <WiSnow className={`text-indigo-100 ${className}`} style={style} />,
    fog: <WiFog className={`text-indigo-200 ${className}`} style={style} />,
    clear: isNight ? 
      <WiNightClear className={`text-indigo-200 ${className}`} style={style} /> :
      <WiDaySunny className={`text-indigo-200 ${className}`} style={style} />,
    clouds: isNight ?
      <WiNightAltCloudy className={`text-indigo-100 ${className}`} style={style} /> :
      <WiDayCloudy className={`text-indigo-100 ${className}`} style={style} />
  };

  if (id >= 200 && id < 300) return iconMap.thunderstorm;
  if (id >= 300 && id < 400) return iconMap.drizzle;
  if (id >= 500 && id < 600) return iconMap.rain;
  if (id >= 600 && id < 700) return iconMap.snow;
  if (id >= 700 && id < 800) return iconMap.fog;
  if (id === 800) return iconMap.clear;
  if (id > 800) return iconMap.clouds;
  
  return <WiCloudy className={`text-indigo-100 ${className}`} style={style} />;
});

// Optimized Sub-components
const WeatherStat = memo(({ label, value, icon }) => (
  <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-slate-700/30 rounded-xl">
    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
      <div className="text-indigo-500 dark:text-indigo-400">{icon}</div>
      <span className="text-xs font-semibold uppercase tracking-wider">{label}</span>
    </div>
    <span className="font-bold text-slate-800 dark:text-white">{value}</span>
  </div>
));

const InsightItem = memo(({ label, value, icon, color = "indigo" }) => {
  const colors = {
    indigo: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400',
    slate: 'bg-slate-100 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300',
    amber: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400'
  };
  
  return (
    <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-slate-700/30 rounded-xl">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-xl ${colors[color]}`}>{icon}</div>
        <span className="font-semibold text-slate-700 dark:text-slate-300">{label}</span>
      </div>
      <span className="text-xl font-bold text-slate-800 dark:text-white">{value}</span>
    </div>
  );
});

const FeatureCard = memo(({ icon, title, description, color = "indigo" }) => {
  const colors = {
    indigo: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400',
    slate: 'bg-slate-100 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300',
    amber: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400'
  };
  
  return (
    <div className="p-8 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/30 rounded-2xl hover:shadow-xl dark:hover:bg-slate-800/70 transition-all hover:scale-105">
      <div className={`${colors[color]} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-sm`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-white text-center mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-center text-sm leading-relaxed">{description}</p>
    </div>
  );
});

// Hero Section Component
const HeroSection = memo(({ weather, city, setCity, fetchWeather, error, loading }) => {
  const activeBg = weather?.weather?.[0]?.main 
    ? BACKGROUNDS[weather.weather[0].main] || BACKGROUNDS.Default
    : BACKGROUNDS.Default;

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ 
        backgroundImage: weather ? `url(${activeBg})` : 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[3px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-12 bg-white/10 dark:bg-slate-900/40 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
              <Cloud size={24} className="text-indigo-300" />
            </div>
            <span className="text-sm font-mono tracking-wider text-white/80">WEATHER FORECAST PLATFORM</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6">
            Atmospheric <br />
            <span className="text-indigo-300">Precision.</span>
          </h1>
          
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Real-time weather monitoring insights. Accurate forecasts worldwide.
          </p>

          <form onSubmit={fetchWeather} className="max-w-md mx-auto relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              className="w-full pl-12 pr-28 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white text-lg outline-none placeholder:text-white/30 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
              placeholder="Enter city name..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-label="Search for a city"
            />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-white text-sm font-semibold transition-all shadow-md shadow-indigo-500/20"
              disabled={loading}
            >
              Search
            </button>
          </form>

          {error && (
            <div className="max-w-md mx-auto mt-6 flex items-center justify-center gap-2 bg-red-500/20 border border-red-500/30 text-red-200 px-6 py-3 rounded-xl text-sm backdrop-blur-md">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          {loading && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <Cpu className="animate-spin text-indigo-300" size={20} />
              <span className="text-white/60 text-sm">Fetching weather data...</span>
            </div>
          )}

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

// Weather Display Section
const WeatherDisplaySection = memo(({ weather }) => (
  <section id="weather-display" className="py-20 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white mb-4">
          Current Weather
        </h2>
        <p className="text-slate-600 dark:text-slate-400">Real-time atmospheric data</p>
        <div className="w-20 h-1 bg-indigo-400 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800/60 dark:backdrop-blur-xl border border-slate-200 dark:border-slate-700/50 rounded-3xl shadow-xl overflow-hidden hover:scale-[1.02] transition-all duration-300">
          <div className="relative h-48 bg-gradient-to-r from-indigo-600 to-slate-700 p-8">
            <div className="absolute top-4 right-4">
              <WeatherIcon 
                id={weather?.weather?.[0]?.id} 
                iconCode={weather?.weather?.[0]?.icon}
                size={64} 
                className="text-white/90" 
              />
            </div>
            <p className="text-indigo-100 font-bold uppercase text-sm tracking-wider">
              {weather?.sys?.country} • LIVE
            </p>
            <h3 className="text-4xl font-black text-white mt-4">{weather?.name}</h3>
          </div>
          
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <div className="text-6xl md:text-7xl font-black text-slate-800 dark:text-white">
                  {Math.round(weather?.main?.temp)}°C
                </div>
                <p className="text-slate-500 dark:text-slate-400 capitalize font-medium mt-2">
                  {weather?.weather?.[0]?.description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/50 px-3 py-1.5 rounded-lg text-sm">
                <Thermometer size={16} className="text-indigo-500" />
                <span>Feels like {Math.round(weather?.main?.feels_like)}°C</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <WeatherStat label="WIND" value={`${Math.round(weather?.wind?.speed * 3.6)} km/h`} icon={<Wind size={18} />} />
              <WeatherStat label="HUMIDITY" value={`${weather?.main?.humidity}%`} icon={<Droplets size={18} />} />
              <WeatherStat label="SUNRISE" value={new Date(weather?.sys?.sunrise * 1000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} icon={<Sunrise size={18} />} />
              <WeatherStat label="SUNSET" value={new Date(weather?.sys?.sunset * 1000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} icon={<Sunset size={18} />} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/60 dark:backdrop-blur-xl border border-slate-200 dark:border-slate-700/50 rounded-3xl shadow-xl p-8 hover:scale-[1.02] transition-all duration-300">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <Cpu size={24} className="text-indigo-500" />
            Climate Insights
          </h3>
          
          <div className="space-y-4">
            <InsightItem label="Visibility" value={`${(weather?.visibility / 1000).toFixed(1)} km`} icon={<Eye size={18} />} color="indigo" />
            <InsightItem label="Pressure" value={`${weather?.main?.pressure} hPa`} icon={<Gauge size={18} />} color="slate" />
            <InsightItem label="Feels Like" value={`${Math.round(weather?.main?.feels_like)}°C`} icon={<Thermometer size={18} />} color="amber" />
          </div>

          <div className="mt-6 p-5 bg-gradient-to-r from-indigo-50 to-slate-50 dark:from-indigo-950/30 dark:to-slate-950/30 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl">
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
              <span className="font-bold text-indigo-600 dark:text-indigo-400">Analysis:</span>{" "}
              Conditions in {weather?.name}:{" "}
              {weather?.main?.temp > 25 ? "warm" : weather?.main?.temp < 10 ? "cool" : "moderate"} temps, 
              {weather?.main?.humidity > 70 ? " high humidity" : " moderate humidity"}.
            </p>
          </div>

          <Link to="/weather" className="mt-6 flex items-center justify-center gap-2 w-full px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-all shadow-md shadow-indigo-500/10">
            Full Dashboard <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  </section>
));

// Features Section
const FeaturesSection = memo(() => (
  <section className="py-20 bg-white dark:bg-slate-950">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white mb-4">
          Why Choose <span className="text-indigo-500">Sky.IO?</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400">Professional weather data with enterprise reliability</p>
        <div className="w-20 h-1 bg-indigo-400 mx-auto mt-4 rounded-full" />
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard icon={<WiDaySunny size={32} />} title="Real-time Data" description="Live weather updates for accurate monitoring" color="indigo" />
        <FeatureCard icon={<MapPin size={32} />} title="Global Coverage" description="Any city worldwide with precision" color="slate" />
        <FeatureCard icon={<Award size={32} />} title="Detailed Insights" description="In-depth analysis for accuracy" color="amber" />
      </div>
    </div>
  </section>
));

// CTA Section
const CTASection = memo(() => (
  <section className="py-20 bg-gradient-to-r from-indigo-600 to-slate-700">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Ready for Accurate Weather?</h2>
      <p className="text-xl text-white/90 mb-8">Get started today.</p>
      <div className="flex gap-4 justify-center flex-wrap">
        <Link to="/weather" className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold hover:scale-105 transition-all inline-flex items-center gap-2 shadow-lg">
          Explore Dashboard <ArrowRight size={18} />
        </Link>
        <Link to="/about" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-bold transition-all">
          Learn More
        </Link>
      </div>
    </div>
  </section>
));

// Main Component
export default function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeatherData = useCallback(async (url, cacheKey) => {
    const cached = weatherCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    const res = await fetch(url);
    const data = await res.json();
    
    if (res.ok) {
      weatherCache.set(cacheKey, { data, timestamp: Date.now() });
      return data;
    }
    throw new Error(data.message || 'Weather data fetch failed');
  }, []);

  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const cacheKey = `coord:${lat},${lon}`;
      const data = await fetchWeatherData(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
        cacheKey
      );
      setWeather(data);
    } catch (e) { 
      setError("Location access failed."); 
    }
    setLoading(false);
  }, [fetchWeatherData]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
        () => console.log('Location permission denied')
      );
    }
  }, [fetchWeatherByCoords]);

  const fetchWeather = useCallback(async (e) => {
    e?.preventDefault();
    if (!city.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const cacheKey = `city:${city.toLowerCase()}`;
      const data = await fetchWeatherData(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
        cacheKey
      );
      setWeather(data);
      setTimeout(() => {
        document.getElementById('weather-display')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (e) { 
      setWeather(null);
      setError(`City "${city}" not found.`); 
    }
    setLoading(false);
  }, [city, fetchWeatherData]);

  const pageTitle = weather 
    ? `${weather.name} Weather | ${Math.round(weather.main.temp)}°C | SkyCast`
    : 'SkyCast | Weather Forecast Platform';
  
  const pageDescription = weather
    ? `Current weather in ${weather.name}, ${weather.sys.country}: ${weather.weather[0].description}. Temperature: ${Math.round(weather.main.temp)}°C with ${weather.main.humidity}% humidity.`
    : 'Get real-time weather data, accurate forecasts, and climate insights for any city worldwide. Free weather dashboard with 5-day forecast.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`weather, forecast, ${weather?.name || ''}, temperature, climate, weather dashboard, live weather, 5-day forecast`} />
        <meta name="author" content="SkyCast" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <HeroSection 
          weather={weather}
          city={city}
          setCity={setCity}
          fetchWeather={fetchWeather}
          error={error}
          loading={loading}
        />

        {weather && <WeatherDisplaySection weather={weather} />}

        <FeaturesSection />
        <CTASection />
      </div>
    </>
  );
}