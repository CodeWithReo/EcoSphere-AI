import React, { useState } from 'react';
import { Leaf, Globe, Flame, Award, ArrowRight, ShieldCheck, Zap, Users, TreePine, Sparkles, TrendingDown, Sun, Moon } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  onOpenLogin: () => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  username?: string | null;
}

export default function LandingPage({ onStart, onOpenLogin, theme, setTheme, username }: LandingPageProps) {
  // Interactive Live Teaser Mini-Calculator State
  const [commuteDistance, setCommuteDistance] = useState(30); // in km
  const [meatMeals, setMeatMeals] = useState(5); // meals per week
  const [solarEnabled, setSolarEnabled] = useState(false);

  // Dynamic Live Impact Computations
  // Commute: replacing 30km driving (0.20 kg CO2/km) with public transport/cycling saves 0.15 kg CO2/km
  const carCommuteEmissions = commuteDistance * 5 * 52 * 0.20; 
  const trainCommuteEmissions = commuteDistance * 5 * 52 * 0.04;
  const transportSavings = carCommuteEmissions - trainCommuteEmissions;

  const meatEmissions = meatMeals * 52 * 6.0; 
  const plantEmissions = meatMeals * 52 * 0.8; 
  const foodSavings = meatEmissions - plantEmissions;

  const solarSavings = solarEnabled ? 180 * 12 * 0.43 : 0; 

  const totalAnnualSaved = transportSavings + foodSavings + solarSavings;
  const treesEquivalent = Math.max(0, Math.round(totalAnnualSaved / 22)); 
  const moneySaved = Math.max(0, Math.round((commuteDistance * 5 * 52 * 0.14) + (solarEnabled ? 45 * 12 : 0))); 

  const isLight = theme === 'light';

  return (
    <div id="landing-page" className={`min-h-screen font-sans transition-colors duration-300 relative ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
      
      {/* Decorative Blur Orbits */}
      <div className="absolute top-0 left-0 w-full h-[600px] overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-250px] left-[50%] -translate-x-[50%] w-[800px] h-[800px] rounded-full blur-[160px] opacity-40 ${isLight ? 'bg-emerald-100' : 'bg-emerald-500/10'}`} />
        <div className={`absolute top-[300px] left-[-150px] w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 ${isLight ? 'bg-teal-100' : 'bg-teal-500/5'}`} />
      </div>

      {/* Corporate Premium Header */}
      <header className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${isLight ? 'bg-white/80 border-slate-200' : 'bg-slate-950/85 border-white/5'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-3 group cursor-pointer"
            title="Return to top of page"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-[2px] flex items-center justify-center shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform">
              <div className={`w-full h-full rounded-[10px] flex items-center justify-center ${isLight ? 'bg-white' : 'bg-slate-950'}`}>
                <Leaf className="w-5 h-5 text-emerald-500" />
              </div>
            </div>
            <div>
              <span className={`font-bold text-xl tracking-tight ${isLight ? 'text-slate-900' : 'text-white'} group-hover:text-emerald-500 transition-colors`}>EcoSphere</span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#stats" className={`transition-colors ${isLight ? 'text-slate-600 hover:text-emerald-600' : 'text-slate-300 hover:text-emerald-400'}`}>Eco Impact</a>
            <a href="#demo" className={`transition-colors ${isLight ? 'text-slate-600 hover:text-emerald-600' : 'text-slate-300 hover:text-emerald-400'}`}>Habit Calculator</a>
            <a href="#features" className={`transition-colors ${isLight ? 'text-slate-600 hover:text-emerald-600' : 'text-slate-300 hover:text-emerald-400'}`}>Features</a>
          </div>

          <div className="flex items-center space-x-4">
            {/* Theme Toggle icon */}
            <button
              onClick={() => setTheme(isLight ? 'dark' : 'light')}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${isLight ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200' : 'bg-slate-900 border-white/5 text-slate-300 hover:border-emerald-500/20'}`}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {username ? (
              <button 
                onClick={onStart}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 active:scale-95 transition-all shadow-md shadow-emerald-500/25 cursor-pointer flex items-center space-x-2"
              >
                <span>Dashboard ({username})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={onOpenLogin}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 active:scale-95 transition-all shadow-md shadow-emerald-500/25 cursor-pointer flex items-center space-x-2"
              >
                <span>Log In / Sign Up</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section Container */}
      <section className="relative pt-12 pb-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        <div className="lg:col-span-7 space-y-8">
          <div className={`inline-flex items-center space-x-2 py-1.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider ${isLight ? 'bg-emerald-100 border border-emerald-200 text-emerald-800' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'}`}>
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-emerald-500" />
            <span>Your Personal Eco Companion</span>
          </div>

          <h1 className={`text-4xl sm:text-6xl font-black tracking-tight leading-[1.08] ${isLight ? 'text-slate-900' : 'text-white'}`}>
            Easy Carbon Tracking &<br/>
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 bg-clip-text text-transparent">Smart Eco Advices</span>
          </h1>

          <p className={`text-lg max-w-xl leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            Understand, track, and easily lower your daily carbon footprint. Take photos of shopping receipts to scan items, join friendly eco-goals, and get simple custom plans to lower utility bills.
          </p>

          {/* Quick Statistic Metrics */}
          <div className={`grid grid-cols-3 gap-6 pt-6 border-t max-w-lg ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
            <div>
              <div className="font-extrabold text-2xl sm:text-3xl text-emerald-500">14,200 kg</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">CO₂ Limit Saved</div>
            </div>
            <div>
              <div className="font-extrabold text-2xl sm:text-3xl text-teal-500">5.8M</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">Eco Points Given</div>
            </div>
            <div>
              <div className="font-extrabold text-2xl sm:text-3xl text-emerald-500">145K</div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">Trees Equivalent</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={username ? onStart : onOpenLogin}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold hover:opacity-95 active:scale-[0.98] transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center space-x-2 text-base cursor-pointer"
            >
              <span>{username ? 'Open Dashboard' : 'Get Started Free'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#demo"
              className={`px-8 py-4 rounded-xl border text-base font-bold transition-all flex items-center justify-center space-x-2 ${isLight ? 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700' : 'bg-slate-900 border-white/10 hover:bg-slate-800 text-slate-100'}`}
            >
              <span>Try Habit Simulator</span>
            </a>
          </div>
        </div>

        {/* Hero Interactive Area */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className={`absolute inset-0 rounded-full blur-[100px] z-0 ${isLight ? 'bg-emerald-200/20' : 'bg-emerald-500/10'}`} />
          
          <div className={`relative w-full max-w-[420px] aspect-square rounded-3xl border p-6 shadow-2xl z-10 overflow-hidden flex flex-col justify-between transition-colors ${isLight ? 'bg-white border-slate-200 shadow-slate-150' : 'bg-slate-900/60 border-white/10 shadow-black/80'}`}>
            <div className={`flex items-center justify-between border-b pb-4 ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">Live Eco Sphere</span>
              </div>
              <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase bg-emerald-500/10 py-1 px-2 rounded">Active Tracker</span>
            </div>

            {/* Orbit Spheres */}
            <div className="flex items-center justify-center my-6 relative min-h-[160px]">
              <svg viewBox="0 0 200 200" className="w-44 h-44 animate-[spin_40s_linear_infinite]">
                <defs>
                  <linearGradient id="orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="85" stroke={isLight ? "rgba(16, 185, 129, 0.08)" : "rgba(16, 185, 129, 0.1)"} strokeWidth="1" fill="none" />
                <circle cx="100" cy="100" r="65" stroke="url(#orbit-grad)" strokeWidth="2.5" fill="none" strokeDasharray="140 80" />
                <circle cx="100" cy="100" r="45" stroke={isLight ? "rgba(20, 184, 166, 0.1)" : "rgba(20, 184, 166, 0.15)"} strokeWidth="1" fill="none" />
                <circle cx="150" cy="50" r="7" fill="#10b981" />
                <circle cx="50" cy="150" r="5" fill="#14b8a6" />
                <circle cx="100" cy="150" r="9" fill="#10b981" fillOpacity="0.8" />
              </svg>
              
              <div className={`absolute w-20 h-20 rounded-full border flex flex-col items-center justify-center shadow-2xl transition-colors ${isLight ? 'bg-white border-slate-100 shadow-slate-100' : 'bg-slate-950 border-emerald-500/20 shadow-emerald-500/10'}`}>
                <Globe className="w-8 h-8 text-emerald-500 animate-[bounce_3s_ease-in-out_infinite]" />
              </div>
            </div>

            {/* Quick Demo Feed */}
            <div className={`rounded-xl p-3 border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/80 border-white/5'} space-y-1`}>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Latest Action Logged</div>
              <div className="flex justify-between items-center">
                <span className={`text-[11px] font-medium ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Commuted by solar tram train</span>
                <span className="text-[11px] text-emerald-500 font-bold font-mono">-3.4 kg CO₂ saved</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decarbonization Info Section */}
      <section id="stats" className={`py-16 border-t border-b transition-colors ${isLight ? 'bg-white border-slate-200' : 'bg-slate-950 border-white/5'}`}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center md:text-left space-y-2">
            <h3 className={`font-extrabold text-2xl tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>Real Environmental Savings</h3>
            <p className="text-slate-400 text-sm">Every single activity counts. See how simple choices create direct planetary benefits.</p>
          </div>
          <div className={`p-6 rounded-2xl border flex items-center space-x-4 transition-colors ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/40 border-white/5'}`}>
            <div className="p-3.5 rounded-xl bg-cyan-500/10 text-cyan-500">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Average Savings Per User</div>
              <div className={`text-xl font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>-28% Footprint</div>
            </div>
          </div>
          <div className={`p-6 rounded-2xl border flex items-center space-x-4 transition-colors ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/40 border-white/5'}`}>
            <div className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-500">
              <TreePine className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Trees Replaced</div>
              <div className={`text-xl font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>340,500 Trees</div>
            </div>
          </div>
          <div className={`p-6 rounded-2xl border flex items-center space-x-4 transition-colors ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/40 border-white/5'}`}>
            <div className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-500">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Active Eco Champions</div>
              <div className={`text-xl font-bold mt-0.5 ${isLight ? 'text-slate-900' : 'text-white'}`}>42,500 Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Habit Simulator Panel */}
      <section id="demo" className="py-24 px-6 relative z-10 max-w-7xl mx-auto">
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto shadow-lg border ${isLight ? 'bg-emerald-100 border-emerald-200 text-emerald-600' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`}>
            <Zap className="w-6 h-6" />
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight capitalize ${isLight ? 'text-slate-900' : 'text-white'}`}>
            Daily Lifestyle Simulator
          </h2>
          <p className="text-slate-400 text-base">
            Change the sliders below to see how simple daily choices save carbon, money, and plant trees!
          </p>
        </div>

        {/* Simulator Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Slider controls panel */}
          <div className={`lg:col-span-6 border rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/10'}`}>
            <h3 className="text-base font-black text-emerald-500 uppercase tracking-widest pb-3 border-b border-dashed border-slate-200/50">
              Choose Your Daily Habits
            </h3>
            
            {/* Slider 1 */}
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className={`font-semibold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Weekly Car Riding</span>
                <span className="font-mono text-emerald-500 font-bold">{commuteDistance * 5} km / week</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                step="5"
                value={commuteDistance}
                onChange={(e) => setCommuteDistance(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-emerald-500/20 accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>0 km (No Driving)</span>
                <span>500 km / wk</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className={`font-semibold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Meat Meals per Week</span>
                <span className="font-mono text-emerald-500 font-bold">{meatMeals} meals / week</span>
              </div>
              <input 
                type="range"
                min="0"
                max="14"
                step="1"
                value={meatMeals}
                onChange={(e) => setMeatMeals(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-emerald-500/20 accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>0 meals (Vegetarian)</span>
                <span>14 meals / wk</span>
              </div>
            </div>

            {/* Switch option */}
            <div className={`flex items-center justify-between p-4 rounded-2xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-white/5'}`}>
              <div>
                <h4 className={`text-sm font-bold ${isLight ? 'text-slate-800' : 'text-white'}`}>Use Solar Power at Home</h4>
                <p className="text-xs text-slate-400 mt-1">Lowers electricity pollution up to 80%.</p>
              </div>
              <button 
                onClick={() => setSolarEnabled(!solarEnabled)}
                className={`w-14 h-8 rounded-full transition-colors relative cursor-pointer ${solarEnabled ? 'bg-emerald-500' : 'bg-slate-400'}`}
              >
                <div className={`absolute top-1 w-6 h-6 rounded-full bg-slate-950 transition-all ${solarEnabled ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>

          {/* Savings Outcome Shield */}
          <div className={`lg:col-span-6 border rounded-3xl p-6 sm:p-8 text-center flex flex-col justify-between shadow-2xl relative overflow-hidden transition-colors ${isLight ? 'bg-slate-100 border-emerald-500/20 shadow-slate-200/50' : 'bg-gradient-to-tr from-slate-900 to-slate-950 border-emerald-500/20 shadow-black'}`}>
            <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-2xl opacity-40" />
            
            <div>
              <span className="text-xs font-bold text-emerald-500 tracking-widest uppercase mb-1 block">Your Potential Annual Savings</span>
              <div className={`text-5xl sm:text-7xl font-black font-mono tracking-tight my-4 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                -{Math.round(totalAnnualSaved).toLocaleString()} <span className="text-lg sm:text-2xl text-emerald-500 font-medium">kg CO₂</span>
              </div>
              <p className="text-slate-400 text-sm max-w-sm mx-auto">
                Small adjustments build up over the year. Here is how your changes directly benefit our environment:
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 my-8">
              <div className={`p-5 rounded-2xl border flex flex-col items-center justify-center transition-colors ${isLight ? 'bg-white border-slate-200' : 'bg-slate-950/60 border-white/5'}`}>
                <TreePine className="w-8 h-8 text-emerald-500 mb-2" />
                <span className={`font-mono text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{treesEquivalent}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mt-0.5">Trees Planted</span>
              </div>

              <div className={`p-5 rounded-2xl border flex flex-col items-center justify-center transition-colors ${isLight ? 'bg-white border-slate-200' : 'bg-slate-950/60 border-white/5'}`}>
                <Zap className="w-8 h-8 text-emerald-500 mb-2" />
                <span className={`font-mono text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>₹{moneySaved.toLocaleString()}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mt-0.5">Travel & Power Saved</span>
              </div>
            </div>

            <button 
              onClick={username ? onStart : onOpenLogin}
              className="w-full py-4 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 active:scale-95 transition-all text-sm uppercase tracking-wider cursor-pointer shadow-lg shadow-emerald-500/20"
            >
              Apply This Eco Plan
            </button>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid Row */}
      <section id="features" className={`py-24 border-t border-b px-6 transition-colors ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/30 border-white/5'}`}>
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">ECO-FRIENDLY LIVING</span>
            <h2 className={`text-3xl sm:text-4xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>Simple Yet Powerful Eco Features</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`p-8 rounded-3xl border transition-all group ${isLight ? 'bg-slate-50 border-slate-200 hover:shadow-lg' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className={`text-xl font-bold group-hover:text-emerald-500 transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Easy Everyday Tracking</h3>
              <p className="text-slate-400 text-sm leading-relaxed mt-3">
                Log your daily activities in seconds across transport, dinners, home power bills, composting, recycling, and shopping.
              </p>
            </div>

            <div className={`p-8 rounded-3xl border transition-all group ${isLight ? 'bg-slate-50 border-slate-200 hover:shadow-lg' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className={`text-xl font-bold group-hover:text-emerald-500 transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Smart AI Eco Assistant</h3>
              <p className="text-slate-400 text-sm leading-relaxed mt-3">
                Get friendly, friendly carbon hints and customized checklist tips from our integrated AI Coach to help you lower bills and make smart diet choices.
              </p>
            </div>

            <div className={`p-8 rounded-3xl border transition-all group ${isLight ? 'bg-slate-50 border-slate-200 hover:shadow-lg' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className={`text-xl font-bold group-hover:text-emerald-500 transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Milestones & Fun Badges</h3>
              <p className="text-slate-400 text-sm leading-relaxed mt-3">
                Watch your points soar, build stable daily streak targets, finish fun green activities, and gather rewards into your badge trophy cabinet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`py-12 text-slate-500 text-sm border-t ${isLight ? 'bg-slate-100 border-slate-200 text-slate-500' : 'bg-slate-950 border-white/5 text-slate-600'} text-center px-6`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-2">
            <span className={`font-bold ${isLight ? 'text-slate-700' : 'text-white'}`}>EcoSphere</span>
            <span>- Daily Green Tracker Initiative 2026.</span>
          </div>
          <div className="flex space-x-6 text-xs">
            <span className="hover:text-slate-300 cursor-pointer">Security info</span>
            <span className="hover:text-slate-300 cursor-pointer">Eco compliance</span>
            <span className="hover:text-slate-300 cursor-pointer">Usage Agreement</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
