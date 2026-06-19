import React, { useState } from 'react';
import { Leaf, Eye, EyeOff, Mail, User, Lock, ArrowRight, Sun, Moon } from 'lucide-react';

interface AuthScreenProps {
  onLoginSuccess: (username: string, email: string) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  onBack?: () => void;
}

export default function AuthScreen({ onLoginSuccess, theme, setTheme, onBack }: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();

    // Basic Validation
    if (!normalizedEmail || !password || (isSignUp && !normalizedUsername)) {
      setError('Please fill in all the required fields.');
      return;
    }

    if (!normalizedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    // Seed default users if they are not already stored locally
    const defaultUsers = [
      { email: 'eco.champion@earth.org', username: 'EcoChampion', password: 'planet123' },
      { email: 'eco.expert@earth.org', username: 'EcoExpert', password: 'planet123' }
    ];

    setTimeout(() => {
      setLoading(false);
      
      let registeredUsers = [];
      try {
        const stored = localStorage.getItem('eco_registered_users');
        if (stored) {
          registeredUsers = JSON.parse(stored);
        } else {
          registeredUsers = defaultUsers;
          localStorage.setItem('eco_registered_users', JSON.stringify(defaultUsers));
        }
      } catch (err) {
        registeredUsers = defaultUsers;
      }

      if (isSignUp) {
        // Sign Up Flow
        const alreadyExists = registeredUsers.some((u: any) => u.email.toLowerCase() === normalizedEmail);
        if (alreadyExists) {
          setError('An account with this email already exists. Please log in instead.');
          return;
        }

        const newUser = {
          email: normalizedEmail,
          username: normalizedUsername,
          password: password
        };

        registeredUsers.push(newUser);
        localStorage.setItem('eco_registered_users', JSON.stringify(registeredUsers));

        // Let the user know they signed up successfully, then change layout to login
        setSuccessMsg(`Account registered successfully as @${normalizedUsername}! Please log in with your credentials to set up your profile.`);
        setIsSignUp(false);
      } else {
        // Log In Flow
        const user = registeredUsers.find((u: any) => u.email.toLowerCase() === normalizedEmail);
        if (!user) {
          setError('This email is not registered. Please Sign Up first to create your EcoSphere account!');
          return;
        }

        if (user.password !== password) {
          setError('Incorrect password. Please verify your credentials and try again.');
          return;
        }

        const userToSave = {
          username: user.username,
          email: user.email,
          isLoggedIn: true
        };
        
        localStorage.setItem('eco_user_session', JSON.stringify(userToSave));
        onLoginSuccess(userToSave.username, userToSave.email);
      }
    }, 1200);
  };

  const handleTestLogin = (profileType: 'champion' | 'expert') => {
    setError('');
    setSuccessMsg('');
    // Ensure default users are seeded in registered list for seamless demo buttons functionality
    const defaultUsers = [
      { email: 'eco.champion@earth.org', username: 'EcoChampion', password: 'planet123' },
      { email: 'eco.expert@earth.org', username: 'EcoExpert', password: 'planet123' }
    ];
    let registeredUsers = [];
    try {
      const stored = localStorage.getItem('eco_registered_users');
      if (stored) {
        registeredUsers = JSON.parse(stored);
      } else {
        registeredUsers = defaultUsers;
        localStorage.setItem('eco_registered_users', JSON.stringify(defaultUsers));
      }
    } catch (err) {
      registeredUsers = defaultUsers;
    }

    if (profileType === 'expert') {
      const expertEmail = 'eco.expert@earth.org';
      const exists = registeredUsers.some((u: any) => u.email.toLowerCase() === expertEmail);
      if (!exists) {
        registeredUsers.push({ email: expertEmail, username: 'EcoExpert', password: 'planet123' });
        localStorage.setItem('eco_registered_users', JSON.stringify(registeredUsers));
      }
      setEmail(expertEmail);
      setUsername('EcoExpert');
      setPassword('planet123');
    } else {
      const championEmail = 'eco.champion@earth.org';
      const exists = registeredUsers.some((u: any) => u.email.toLowerCase() === championEmail);
      if (!exists) {
        registeredUsers.push({ email: championEmail, username: 'EcoChampion', password: 'planet123' });
        localStorage.setItem('eco_registered_users', JSON.stringify(registeredUsers));
      }
      setEmail(championEmail);
      setUsername('EcoChampion');
      setPassword('planet123');
    }
    setIsSignUp(false);
  };

  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
      
      {/* Decorative background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-200px] left-[50%] -translate-x-[50%] w-[600px] h-[600px] rounded-full blur-[140px] opacity-40 ${isLight ? 'bg-emerald-200' : 'bg-emerald-500/10'}`} />
        <div className={`absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full blur-[120px] opacity-25 ${isLight ? 'bg-teal-200' : 'bg-teal-500/5'}`} />
      </div>

      {/* Top Header Row Panel */}
      <header className={`h-20 flex items-center justify-between px-6 sm:px-12 border-b z-10 ${isLight ? 'border-slate-200 bg-white/70' : 'border-white/5 bg-slate-950/70'} backdrop-blur-md sticky top-0`}>
        <div 
          onClick={onBack}
          className="flex items-center space-x-3 cursor-pointer group hover:opacity-85 transition-opacity"
          title="Return to home page"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Leaf className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <span className={`font-extrabold text-lg ${isLight ? 'text-slate-900' : 'text-white'}`}>EcoSphere</span>
            <span className="text-emerald-500 font-extrabold ml-1 uppercase text-xs px-1.5 py-0.5 rounded bg-emerald-500/10">App</span>
          </div>
        </div>

        {/* Theme Toggler */}
        <button
          onClick={() => setTheme(isLight ? 'dark' : 'light')}
          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${isLight ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100' : 'bg-slate-900 border-white/5 text-slate-300 hover:border-emerald-500/20'}`}
          title={isLight ? 'Switch to Dark' : 'Switch to Dark'}
        >
          {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Core Auth Card */}
      <main className="flex-1 max-w-md w-full mx-auto px-6 py-12 flex flex-col justify-center z-10">
        <div className={`p-8 rounded-3xl border shadow-xl relative backdrop-blur-xl transition-all duration-300 ${isLight ? 'bg-white border-slate-200/80 shadow-slate-200/50' : 'bg-slate-900/60 border-white/5 shadow-black/40'}`}>
          
          {/* SEPARATED LOGIN & SIGNUP OPTION TABS */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-white/5 mb-6 text-xs font-bold text-center gap-1">
            <button
              type="button"
              onClick={() => {
                setError('');
                setSuccessMsg('');
                setIsSignUp(false);
              }}
              className={`py-2.5 rounded-lg transition-all cursor-pointer ${
                !isSignUp 
                  ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold' 
                  : `text-slate-400 hover:text-slate-600 dark:hover:text-slate-250`
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setError('');
                setSuccessMsg('');
                setIsSignUp(true);
              }}
              className={`py-2.5 rounded-lg transition-all cursor-pointer ${
                isSignUp 
                  ? 'bg-emerald-500 text-slate-950 shadow-sm font-extrabold' 
                  : `text-slate-400 hover:text-slate-600 dark:hover:text-slate-250`
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="space-y-1.5 text-center mb-6">
            <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
              {isSignUp ? 'Create your Account' : 'Welcome Back'}
            </h1>
            <p className="text-xs text-slate-400 leading-normal">
              {isSignUp 
                ? 'Register with EcoSphere to log carbon footprints and claim reward items!'
                : 'Log in to calculate emissions, scan receipts, and chat with your green coach.'
              }
            </p>
          </div>

          {error && (
            <div className={`p-4 rounded-xl text-xs font-semibold mb-6 border animate-shake ${isLight ? 'bg-red-50 text-red-700 border-red-200' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
              ⚠️ {error}
            </div>
          )}

          {successMsg && (
            <div className={`p-4 rounded-xl text-xs font-semibold mb-6 border animate-pulse ${isLight ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20'}`}>
              🎉 {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 uppercase tracking-wider block">Username</label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    maxLength={30}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter custom username"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border focus:outline-none transition-all text-sm ${
                      isLight 
                        ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-500 bg-white' 
                        : 'bg-slate-950 border-white/10 text-slate-100 focus:border-emerald-500'
                    }`}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="co2.champion@earth.org"
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl border focus:outline-none transition-all text-sm ${
                    isLight 
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-500 bg-white' 
                      : 'bg-slate-950 border-white/10 text-slate-100 focus:border-emerald-500'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Password</label>
                {!isSignUp && (
                  <button 
                    type="button" 
                    onClick={() => setSuccessMsg("Password recovery hint: Use 'planet123' as the password with the default demo emails.")}
                    className="text-xs text-emerald-500 hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-11 pr-12 py-3.5 rounded-xl border focus:outline-none transition-all text-sm ${
                    isLight 
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-500 bg-white' 
                      : 'bg-slate-950 border-white/10 text-slate-100 focus:border-emerald-500'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-300 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold active:scale-[0.98] transition-all flex items-center justify-center space-x-2 text-sm uppercase tracking-wider cursor-pointer shadow-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-emerald-500/15 ${loading ? 'opacity-80' : ''}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isSignUp ? 'Create My Account' : 'Log In to My Space'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Sandbox Login Indicator */}
          <div className={`mt-8 pt-6 border-t text-center space-y-3.5 ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
            <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase font-bold block">Fill Demo Account Credentials</span>
            <div className="flex flex-col sm:flex-row justify-center gap-2">
              <button
                type="button"
                onClick={() => handleTestLogin('champion')}
                className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isLight 
                    ? 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200' 
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:bg-slate-800'
                }`}
              >
                🌱 EcoChampion Demo
              </button>
              <button
                type="button"
                onClick={() => handleTestLogin('expert')}
                className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isLight 
                    ? 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200' 
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:bg-slate-800'
                }`}
              >
                🌟 EcoExpert Demo
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Footer Info */}
      <footer className="py-8 text-center text-xs text-slate-500">
        EcoSphere secures all username metrics locally. Done in compliance with planetary guidelines.
      </footer>
    </div>
  );
}
