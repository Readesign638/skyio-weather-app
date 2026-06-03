// src/pages/About.js
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Cloud, Code, Zap, Shield, Sparkles, Rocket, 
  Cpu, Globe, Heart, Github, Linkedin,
  Award, Clock, RefreshCw, MapPin, Mail
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const currentYear = new Date().getFullYear();
  
  const features = [
    {
      icon: <Cloud className="text-blue-400" size={24} />,
      title: "Real-time Weather Data",
      description: "Powered by OpenWeatherMap API with live updates and accurate forecasting.",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Zap className="text-yellow-400" size={24} />,
      title: "Blazing Fast Performance",
      description: "Optimized with lazy loading, debounced search, and efficient state management.",
      color: "from-yellow-500/20 to-orange-500/20"
    },
    {
      icon: <Shield className="text-green-400" size={24} />,
      title: "Secure & Private",
      description: "Your data is encrypted and never shared with third parties.",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Sparkles className="text-purple-400" size={24} />,
      title: "Beautiful UI/UX",
      description: "Glassmorphism design with smooth animations and dark mode support.",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <Cpu className="text-indigo-400" size={24} />,
      title: "AI-Powered Insights",
      description: "Smart weather analysis and predictive recommendations.",
      color: "from-indigo-500/20 to-blue-500/20"
    },
    {
      icon: <Globe className="text-teal-400" size={24} />,
      title: "Global Coverage",
      description: "Access weather data for any city worldwide with precision.",
      color: "from-teal-500/20 to-cyan-500/20"
    }
  ];

  const techStack = [
    { name: "React 18", description: "Modern UI library", icon: <Code size={18} /> },
    { name: "TailwindCSS", description: "Utility-first CSS", icon: <Sparkles size={18} /> },
    { name: "Vite", description: "Fast build tool", icon: <Rocket size={18} /> },
    { name: "EmailJS", description: "Email service", icon: <Mail size={18} /> },
    { name: "React Router", description: "Navigation", icon: <Globe size={18} /> },
    { name: "Lucide Icons", description: "Beautiful icons", icon: <Heart size={18} /> }
  ];

  const stats = [
    { label: "Weather Updates", value: "Real-time", icon: <RefreshCw size={20} /> },
    { label: "Coverage", value: "Global", icon: <MapPin size={20} /> },
    { label: "Uptime", value: "99.9%", icon: <Clock size={20} /> },
    { label: "API Response", value: "< 100ms", icon: <Zap size={20} /> }
  ];

  // SEO: Page title and description
  const pageTitle = 'About Sky.IO | Weather Intelligence Platform';
  const pageDescription = 'Sky.IO is a premium weather intelligence platform providing real-time atmospheric data, AI-powered insights, and accurate 5-day forecasts for any location worldwide.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="about Sky.IO, weather platform, weather intelligence, real-time weather, AI weather insights, weather API" />
        <meta name="author" content="Sky.IO Weather" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <div className="max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 p-1 rounded-full px-4 mb-4">
            <Award size={16} className="text-white" />
            <span className="text-xs font-semibold text-white">Version 1.0.0</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            About Sky.IO
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Your premium weather intelligence platform for accurate, real-time atmospheric data
          </p>
          <div className="w-20 h-1 bg-blue-400 mx-auto mt-6 rounded-full" />
        </div>

        {/* Stats Grid - Updated to match glassmorphism */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
              <div className="text-blue-400 mb-2 flex justify-center">{stat.icon}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Features */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 animate-fade-in-up">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Rocket className="text-blue-400" size={28} />
                Key Features
              </h2>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className={`bg-gradient-to-r ${feature.color} p-4 rounded-2xl hover:scale-[1.02] transition-all cursor-pointer border border-white/10`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">{feature.icon}</div>
                      <div>
                        <h3 className="font-bold text-white mb-1">{feature.title}</h3>
                        <p className="text-sm text-white/70">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Tech Stack & Info */}
          <div className="space-y-6">
            {/* Tech Stack */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 animate-fade-in-up animation-delay-200">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Code className="text-blue-400" size={28} />
                Tech Stack
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {techStack.map((tech, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all group border border-white/10">
                    <div className="text-blue-400 group-hover:scale-110 transition-transform">
                      {tech.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">{tech.name}</p>
                      <p className="text-xs text-white/50">{tech.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Developer Info with Social Links */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 shadow-xl text-white animate-fade-in-up animation-delay-300">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Heart size={24} className="text-pink-200" />
                Built With Passion
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                This Single Page Application was crafted with modern web technologies 
                to provide the best weather experience. Real-time updates, beautiful 
                interface, and enterprise-grade reliability.
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-white/20">
                <img 
                  src="https://ui-avatars.com/api/?background=ffffff&color=3b82f6&bold=true&name=RS" 
                  alt="Developer Realeboha Sekhitlane" 
                  className="w-12 h-12 rounded-full border-2 border-white"
                />
                <div>
                  <p className="font-semibold">Realeboha Sekhitlane</p>
                  <p className="text-sm text-white/70">Full Stack Developer</p>
                </div>
                <div className="flex gap-2 ml-auto">
                  <a 
                    href="https://github.com/Readesign638" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:scale-110 transform"
                    aria-label="GitHub Profile"
                  >
                    <Github size={18} />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/realeboha-sekhitlane" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:scale-110 transform"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={18} />
                  </a>
                  <Link 
                    to="/contact" 
                    className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all hover:scale-110 transform"
                    aria-label="Contact Page"
                  >
                    <Mail size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Updated to glassmorphism */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="text-blue-400" size={28} />
            </div>
            <h3 className="font-bold text-white mb-2">Always Updated</h3>
            <p className="text-sm text-white/60">Real-time weather data with automatic refresh</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
            <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="text-green-400" size={28} />
            </div>
            <h3 className="font-bold text-white mb-2">Privacy First</h3>
            <p className="text-sm text-white/60">Your data is safe with us</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
            <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Globe className="text-purple-400" size={28} />
            </div>
            <h3 className="font-bold text-white mb-2">Global Coverage</h3>
            <p className="text-sm text-white/60">Any city, any country, any time</p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-white/40">
            © {currentYear} Sky.IO Weather. Data provided by OpenWeatherMap.
          </p>
        </div>
      </div>
    </>
  );
}