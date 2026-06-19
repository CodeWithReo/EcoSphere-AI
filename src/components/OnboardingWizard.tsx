import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Leaf, ArrowRight, ArrowLeft, Brain, Cpu, Sparkles, Sun, Moon } from 'lucide-react';

interface OnboardingWizardProps {
  onComplete: (profile: UserProfile) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  onBack?: () => void;
  initialProfile?: UserProfile | null;
}

export default function OnboardingWizard({ onComplete, theme, setTheme, onBack, initialProfile }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  const [calibrating, setCalibrating] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(() => {
    if (initialProfile) {
      return { ...initialProfile };
    }
    return {
      age: '25-34',
      country: 'India',
      occupation: 'Software Engineer',
      householdSize: 3,
      vehicle: 'petrol_compact',
      transportHabits: 'hybrid_commute',
      foodHabits: 'balanced_meat',
      energyHabits: 'medium_grid',
      goals: 'carbon_unlocked'
    };
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const updateProfile = (field: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleFinish = () => {
    setCalibrating(true);
    // Simulate real-time carbon calculations
    setTimeout(() => {
      setCalibrating(false);
      onComplete(profile);
    }, 2400);
  };

  const isLight = theme === 'light';

  if (calibrating) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center p-6 font-sans transition-colors duration-300 ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
        <div className={`absolute top-[20%] w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none ${isLight ? 'bg-emerald-100' : 'bg-emerald-500/10'}`} />
        
        <div className="max-w-md w-full text-center space-y-8 relative">
          <div className="flex items-center justify-center">
            <div className={`w-20 h-20 rounded-3xl border-2 border-emerald-500 border-t-transparent animate-spin flex items-center justify-center mb-4 ${isLight ? 'bg-white' : 'bg-slate-900'}`}>
              <Cpu className="w-10 h-10 text-emerald-500 animate-pulse" />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className={`text-2xl font-black tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
              Setting up your personal green profile
            </h2>
            <div className="text-xs font-mono text-emerald-500 font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 py-2 px-4 rounded-xl max-w-xs mx-auto">
              Looking up country statistics...
            </div>
          </div>

          <div className={`space-y-3 pt-6 text-xs text-left p-5 rounded-2xl border font-mono ${isLight ? 'bg-white border-slate-200 text-slate-700' : 'bg-slate-900/60 border-white/5 text-slate-300'}`}>
            <div className="flex justify-between">
              <span>● Loading simple environmental factors</span>
              <span className="text-emerald-500 font-bold">DONE</span>
            </div>
            <div className="flex justify-between">
              <span>● Adding country info ({profile.country})</span>
              <span className="text-emerald-500 font-bold">COMPLETED</span>
            </div>
            <div className="flex justify-between">
              <span>● Applying travel offsets</span>
              <span className="text-emerald-500 font-bold">100% SUCCESS</span>
            </div>
            <div className="flex justify-between items-center">
              <span>● Estimating your scorecard</span>
              <span className="text-emerald-500 font-bold animate-pulse">CREATING TRACKER...</span>
            </div>
          </div>

          <p className="text-slate-400 text-xs animate-pulse">
            Calculating carbon scorecard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="onboarding-wizard" className={`min-h-screen flex flex-col justify-between font-sans selection:bg-emerald-500/30 selection:text-emerald-300 transition-colors duration-300 ${isLight ? 'bg-slate-50 text-slate-950' : 'bg-slate-950 text-slate-100'}`}>
      
      {/* Header Row Panel */}
      <header className={`h-20 border-b flex items-center justify-between px-6 sm:px-12 backdrop-blur-md sticky top-0 z-50 transition-colors ${isLight ? 'bg-white/80 border-slate-200' : 'bg-slate-950/70 border-white/5'}`}>
        <div className="flex items-center space-x-2">
          <Leaf className="w-5 h-5 text-emerald-500 animate-pulse" />
          <span className={`font-bold text-base ${isLight ? 'text-slate-900' : 'text-white'}`}>EcoSphere Environmental Setup</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setTheme(isLight ? 'dark' : 'light')}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${isLight ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200' : 'bg-slate-900 border-white/5 text-slate-300 hover:border-emerald-500/20'}`}
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          
          <div className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
            Step {step} of 3
          </div>
        </div>
      </header>

      {/* Main wizard component */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-12 flex flex-col justify-center">
        <div className={`border p-6 sm:p-10 rounded-3xl backdrop-blur-3xl shadow-2xl relative space-y-8 transition-colors ${isLight ? 'bg-white border-slate-200/80 shadow-slate-100' : 'bg-slate-900/40 border-white/5 shadow-black/80'}`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

          {/* STEP 1: Basic Demographics */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest font-mono">Part 1: About You</span>
                <h2 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Let's set up your profile</h2>
                <p className="text-slate-400 text-sm">Where do you live, and what is your age group? This helps us find accurate local power grid statistics for your profile.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">Age Group</label>
                  <select 
                    value={profile.age} 
                    onChange={(e) => updateProfile('age', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value="18-24">18-24 years</option>
                    <option value="25-34">25-34 years</option>
                    <option value="35-50">35-50 years</option>
                    <option value="50+">50+ years</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">Where Do You Live?</label>
                  <select 
                    value={profile.country} 
                    onChange={(e) => updateProfile('country', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value="India">India (Medium Carbon Grid)</option>
                    <option value="United States">United States (Standard Grid)</option>
                    <option value="United Kingdom">United Kingdom (Highly Efficient Grid)</option>
                    <option value="Germany">Germany (Standard Grid)</option>
                    <option value="Norway">Norway (Water Powered - Low Grid Carbon)</option>
                    <option value="Other">Other Global Coordinates</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">People in Your Home</label>
                  <select
                    value={profile.householdSize}
                    onChange={(e) => updateProfile('householdSize', Number(e.target.value))}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value={1}>1 person (I live alone)</option>
                    <option value={2}>2 people</option>
                    <option value={3}>3 people</option>
                    <option value={4}>4 people</option>
                    <option value={5}>5+ people</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">Your Occupation</label>
                  <input
                    type="text"
                    value={profile.occupation}
                    onChange={(e) => updateProfile('occupation', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                    placeholder="e.g. Designer or Teacher"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Transportation & Food */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest font-mono">Part 2: Travel & Eat Choices</span>
                <h2 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Your Travel & Food Habits</h2>
                <p className="text-slate-400 text-sm font-light">Driving and food choices make up most of daily greenhouse gas emissions. Tell us about yours.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">What kind of car do you ride in?</label>
                  <select 
                    value={profile.vehicle} 
                    onChange={(e) => updateProfile('vehicle', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value="petrol_suv">Standard SUV (Large Petrol Car)</option>
                    <option value="petrol_compact">Compact Sedan (Small Regular Car)</option>
                    <option value="electric">Electric Car (Very Low Emissions)</option>
                    <option value="none">I do not own a private car</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">How often do you travel?</label>
                  <select
                    value={profile.transportHabits}
                    onChange={(e) => updateProfile('transportHabits', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value="car_daily">Drive car daily (Long commutes)</option>
                    <option value="transit_regular">Ride public buses or trains regularly</option>
                    <option value="hybrid_commute">Equally split (Partly remote work)</option>
                    <option value="active_commute">Walk, cycle or ride trams exclusively</option>
                  </select>
                </div>

                <div className="col-span-1 sm:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">What are your meal habits?</label>
                  <select
                    value={profile.foodHabits}
                    onChange={(e) => updateProfile('foodHabits', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value="heavy_meat">Meat focused (Eat red meat regularly)</option>
                    <option value="balanced_meat">Balanced meals (Poultry, seafood & greens)</option>
                    <option value="vegetarian">Vegetarian (No meat, do eat dairy/eggs)</option>
                    <option value="vegan">Plant-Based / Vegan (No animal products, minimal footprint)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Energy & Goals */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest font-mono">Part 3: Your Energy & Saving Goals</span>
                <h2 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Your Home Energy & Saving Targets</h2>
                <p className="text-slate-400 text-sm">Tell us about your home power use and how much CO₂ you want to trim from your footprint.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">Home Power Style</label>
                  <select 
                    value={profile.energyHabits} 
                    onChange={(e) => updateProfile('energyHabits', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value="high_grid">Standard power plan + heavy air conditioning</option>
                    <option value="medium_grid">High-efficiency appliances (No Solar yet)</option>
                    <option value="home_solar">Have Solar panels at home (Partial power offset)</option>
                    <option value="full_neutral">100% Green / renewable energy source plan</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">Your Saving Goal</label>
                  <select
                    value={profile.goals}
                    onChange={(e) => updateProfile('goals', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border focus:border-emerald-500 focus:outline-none text-sm transition-all ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900' 
                        : 'bg-slate-950 border-white/10 text-slate-200'
                    }`}
                  >
                    <option value="low_carbon">Reduce 15% (Beginner target)</option>
                    <option value="carbon_unlocked">Save 35% monthly carbon (Aim High!)</option>
                    <option value="absolute_neutral">Pursue Absolute Climate Neutrality</option>
                  </select>
                </div>
              </div>

              <div className={`p-4 rounded-2xl border flex items-start space-x-3 text-xs text-slate-400 ${isLight ? 'bg-emerald-50 border-emerald-100' : 'bg-emerald-500/5 border-emerald-500/10'}`}>
                <Sparkles className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <p>
                  Finishing this setup unlocks your custom-made dashboard. You can log simple daily choices or photos of receipts to earn green reward points!
                </p>
              </div>
            </div>
          )}

          {/* Stepper Buttons Panel */}
          <div className={`pt-6 border-t flex items-center justify-between ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className={`px-5 py-3 rounded-xl border text-sm font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer ${
                  isLight 
                    ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100' 
                    : 'border-white/10 bg-slate-800 text-slate-300 hover:bg-slate-750'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            ) : onBack ? (
              <button
                type="button"
                onClick={onBack}
                className={`px-5 py-3 rounded-xl border text-sm font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer ${
                  isLight 
                    ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100' 
                    : 'border-white/10 bg-slate-800 text-slate-300 hover:bg-slate-750'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 text-sm font-bold hover:bg-emerald-400 flex items-center space-x-1 ml-auto cursor-pointer shadow-md shadow-emerald-500/15"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 hover:from-emerald-400 hover:to-teal-300 font-bold rounded-xl flex items-center space-x-1.5 text-sm ml-auto shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                <span>Save and Build Dashboard</span>
                <Brain className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Footer info */}
      <footer className="h-16 border-t border-white/5 flex items-center justify-center text-xs text-slate-400 transition-colors">
        EcoSphere matches standard global emission factors. All calculations are real.
      </footer>
    </div>
  );
}
