import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import OnboardingWizard from './components/OnboardingWizard';
import AuthScreen from './components/AuthScreen';
import { UserProfile, CarbonEntry, ChatMessage, Challenge, Badge, CARBON_FACTORS } from './types';
import {
  Leaf, Globe, Shield, Flame, Award, Zap, Train, Car, Bike, ShoppingBag, Trash2, Droplets, Utensils, 
  MessageSquare, Compass, ClipboardList, ScanLine, FileText, Settings, User, LogOut, CheckCircle2, 
  Trophy, Users, BarChart3, AlertCircle, Sparkles, Send, Upload, ChevronRight, Plus, Check, 
  RefreshCw, X, HelpCircle, Activity, Heart, Bell, Eye, EyeOff, Loader2, Download, Sun, Moon
} from 'lucide-react';

import {
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

export default function App() {
  // Global View Navigation & User Session State
  const [currentUser, setCurrentUser] = useState<{ username: string; email: string } | null>(() => {
    const saved = localStorage.getItem('eco_user_session');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.username) {
          return { username: parsed.username, email: parsed.email };
        }
      } catch (e) {
        console.warn('Error reading saved session:', e);
      }
    }
    return null;
  });

  const [session, setSession] = useState<'landing' | 'auth' | 'onboarding' | 'dashboard'>(() => {
    const savedUser = localStorage.getItem('eco_user_session');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const email = parsed.email?.toLowerCase();
        if (email) {
          const savedProfile = localStorage.getItem(`eco_profile_${email}`);
          return savedProfile ? 'dashboard' : 'onboarding';
        }
      } catch (e) {}
    }
    return 'landing';
  });

  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const savedUser = localStorage.getItem('eco_user_session');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const email = parsed.email?.toLowerCase();
        if (email) {
          const saved = localStorage.getItem(`eco_profile_${email}`);
          if (saved) return JSON.parse(saved);
        }
      } catch (e) {}
    }
    return null;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'log' | 'coach' | 'roadmap' | 'scanner' | 'community' | 'admin' | 'profile'>('dashboard');

  // Universal Light/Dark Theme management
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('eco_theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  useEffect(() => {
    localStorage.setItem('eco_theme', theme);
  }, [theme]);

  // Interactive Live Carbon Logs State
  const [entries, setEntries] = useState<CarbonEntry[]>(() => {
    const savedUser = localStorage.getItem('eco_user_session');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const email = parsed.email?.toLowerCase();
        if (email) {
          const savedLogs = localStorage.getItem(`eco_carbon_logs_${email}`);
          if (savedLogs) return JSON.parse(savedLogs);
        }
      } catch (e) {}
    }
    return [
      { id: '1', timestamp: '2026-06-12T12:00:00.000Z', category: 'Transport', subCategory: 'car', value: 45, co2e: 9.0 },
      { id: '2', timestamp: '2026-06-13T14:30:00.000Z', category: 'Food', subCategory: 'meat', value: 1, co2e: 6.0 },
      { id: '3', timestamp: '2026-06-14T09:00:00.000Z', category: 'Energy', subCategory: 'electricity', value: 12, co2e: 5.4 },
      { id: '4', timestamp: '2026-06-15T18:00:00.000Z', category: 'Food', subCategory: 'vegan', value: 2, co2e: 1.0 },
      { id: '5', timestamp: '2026-06-16T11:00:00.000Z', category: 'Shopping', subCategory: 'clothing', value: 1, co2e: 15.0 },
      { id: '6', timestamp: '2026-06-16T15:00:00.000Z', category: 'Waste', subCategory: 'plastic', value: 2, co2e: 2.8 },
    ];
  });

  // User Stats & Gamification State
  const [userScore, setUserScore] = useState(74); // out of 100
  const [greenPoints, setGreenPoints] = useState(() => {
    const savedUser = localStorage.getItem('eco_user_session');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const email = parsed.email?.toLowerCase();
        if (email) {
          const saved = localStorage.getItem(`eco_points_${email}`);
          if (saved) return Number(saved);
        }
      } catch (e) {}
    }
    return 2450;
  });

  const [userXP, setUserXP] = useState(780);
  const [streak, setStreak] = useState(5); // 🔥 day streak
  
  // Custom Alert Notifications Tab
  const [alerts, setAlerts] = useState<Array<{ id: string; text: string; time: string; read: boolean }>>([
    { id: 'a1', text: 'You passed your weekly eco savings target! Earned 150 points.', time: '2 hours ago', read: false },
    { id: 'a2', text: 'Tomorrow is "Meatless Monday" challenge. Get ready to gain bonus points!', time: '1 day ago', read: false },
    { id: 'a3', text: 'Photo receipt shopping scan was successful.', time: '2 days ago', read: true },
  ]);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  // Friendly Chat History with local fallback
  const [coachingHistory, setCoachingHistory] = useState<ChatMessage[]>(() => {
    const savedUser = localStorage.getItem('eco_user_session');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const email = parsed.email?.toLowerCase();
        if (email) {
          const saved = localStorage.getItem(`eco_coach_chat_${email}`);
          if (saved) return JSON.parse(saved);
        }
      } catch (e) {}
    }
    return [
      { role: 'assistant', content: 'Welcome green champion! I am your AI Eco Coach. I have loaded your carbon logs history. Ask me anything about saving power bills, cooking healthy green meals, or picking energy offsets!', timestamp: new Date().toLocaleTimeString() }
    ];
  });

  // Dynamic user session loaded effect & changes coordinator
  useEffect(() => {
    if (currentUser) {
      const email = currentUser.email.toLowerCase();
      
      const savedProfile = localStorage.getItem(`eco_profile_${email}`);
      if (savedProfile) {
        try {
          setProfile(JSON.parse(savedProfile));
        } catch (e) {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }

      const savedLogs = localStorage.getItem(`eco_carbon_logs_${email}`);
      if (savedLogs) {
        try {
          setEntries(JSON.parse(savedLogs));
        } catch (e) {
          setEntries([]);
        }
      } else {
        // Fallback for default test credentials
        if (email === 'eco.champion@earth.org' || email === 'eco.expert@earth.org') {
          setEntries([
            { id: '1', timestamp: '2026-06-12T12:00:00.000Z', category: 'Transport', subCategory: 'car', value: 45, co2e: 9.0 },
            { id: '2', timestamp: '2026-06-13T14:30:00.000Z', category: 'Food', subCategory: 'meat', value: 1, co2e: 6.0 },
            { id: '3', timestamp: '2026-06-14T09:00:00.000Z', category: 'Energy', subCategory: 'electricity', value: 12, co2e: 5.4 },
            { id: '4', timestamp: '2026-06-15T18:00:00.000Z', category: 'Food', subCategory: 'vegan', value: 2, co2e: 1.0 },
            { id: '5', timestamp: '2026-06-16T11:00:00.000Z', category: 'Shopping', subCategory: 'clothing', value: 1, co2e: 15.0 },
            { id: '6', timestamp: '2026-06-16T15:00:00.000Z', category: 'Waste', subCategory: 'plastic', value: 2, co2e: 2.8 },
          ]);
        } else {
          setEntries([]);
        }
      }

      const savedPoints = localStorage.getItem(`eco_points_${email}`);
      if (savedPoints) {
        setGreenPoints(Number(savedPoints));
      } else {
        setGreenPoints(email === 'eco.champion@earth.org' || email === 'eco.expert@earth.org' ? 2450 : 0);
      }

      const savedChat = localStorage.getItem(`eco_coach_chat_${email}`);
      if (savedChat) {
        try {
          setCoachingHistory(JSON.parse(savedChat));
        } catch (e) {
          setCoachingHistory([
            { role: 'assistant', content: 'Welcome green champion! I am your AI Eco Coach. Ask me anything about saving power bills, cooking healthy green meals, or picking energy offsets!', timestamp: new Date().toLocaleTimeString() }
          ]);
        }
      } else {
        setCoachingHistory([
          { role: 'assistant', content: 'Welcome green champion! I am your AI Eco Coach. Ask me anything about saving power bills, cooking healthy green meals, or picking energy offsets!', timestamp: new Date().toLocaleTimeString() }
        ]);
      }
    } else {
      setProfile(null);
    }
  }, [currentUser]);

  // Synchronizers to safe storage states based on the active session account email
  useEffect(() => {
    if (currentUser && profile) {
      localStorage.setItem(`eco_profile_${currentUser.email.toLowerCase()}`, JSON.stringify(profile));
    }
  }, [profile, currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`eco_carbon_logs_${currentUser.email.toLowerCase()}`, JSON.stringify(entries));
    }
  }, [entries, currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`eco_points_${currentUser.email.toLowerCase()}`, String(greenPoints));
    }
  }, [greenPoints, currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`eco_coach_chat_${currentUser.email.toLowerCase()}`, JSON.stringify(coachingHistory));
    }
  }, [coachingHistory, currentUser]);

  const [currentMessage, setCurrentMessage] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Simulator Sliders values
  const [simCarTrips, setSimCarTrips] = useState(4); // trips / wk
  const [simMeatMeals, setSimMeatMeals] = useState(5); // meals / wk
  const [simSmartThermostat, setSimSmartThermostat] = useState(false);
  const [simLedUpgrade, setSimLedUpgrade] = useState(false);

  // File Uploader state
  const [scannerFile, setScannerFile] = useState<File | null>(null);
  const [scannerImageBase64, setScannerImageBase64] = useState<string>('');
  const [scannerLoading, setScannerLoading] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  // Logging Forms choices
  const [logCategory, setLogCategory] = useState<'Transport' | 'Food' | 'Energy' | 'Water' | 'Shopping' | 'Waste'>('Transport');
  const [logSubCategory, setLogSubCategory] = useState('car');
  const [logValue, setLogValue] = useState(15);

  // Gamified Challenges
  const [challenges, setChallenges] = useState<Challenge[]>([
    { id: 'c1', title: 'Car-Free Commute', description: 'Travel at least 10km by riding a bicycle, walking or taking the train.', gpAward: 200, xpAward: 100, completed: true, claimed: false, period: 'daily' },
    { id: 'c2', title: 'Zero Plastics Day', description: 'Avoid buying things with single-use plastic wrapping today.', gpAward: 150, xpAward: 80, completed: false, claimed: false, period: 'daily' },
    { id: 'c3', title: 'No Red Meat Meals', description: 'Eat only plant-based or vegetarian food for 3 consecutive dinners.', gpAward: 400, xpAward: 200, completed: true, claimed: true, period: 'weekly' },
    { id: 'c4', title: 'Thermostat Shield', description: 'Set your air conditioner or heater to eco-friendly 24°C bounds.', gpAward: 300, xpAward: 150, completed: false, claimed: false, period: 'weekly' },
  ]);

  // Trophy Badges list
  const [badges, setBadges] = useState<Badge[]>([
    { id: 'b1', title: 'Eco Pedaler', description: 'Log at least 5 cycling, train or walking routine items.', icon: '🚶', unlocked: true, unlockedAt: '2026-06-14' },
    { id: 'b2', title: 'Wrap Warrior', description: 'Prevent plastic packaging waste by composting or recycling.', icon: '♻️', unlocked: true, unlockedAt: '2026-06-15' },
    { id: 'b3', title: 'Power Guardian', description: 'Upgrade your home grid power options to low consumption.', icon: '💡', unlocked: false },
    { id: 'b4', title: 'Hydration Saver', description: 'Take quick showers to save average water supply.', icon: '💧', unlocked: false },
    { id: 'b5', title: 'Footprint Clipper', description: 'Trim your weekly overall carbon footprint by 100 kg.', icon: '☄️', unlocked: true, unlockedAt: '2026-06-16' },
  ]);

  // Simulated Global Users index
  const [adminUsers, setAdminUsers] = useState([
    { name: 'Meera Patel', email: 'meera.resilient@gmail.com', status: 'Green Champion', score: 94, saves: '520 kg' },
    { name: 'John Doe', email: 'john@earthguard.org', status: 'Eco Explorer', score: 85, saves: '380 kg' },
    { name: 'Sven Lindqvist', email: 'sven.sustainable@sweden.se', status: 'Green Champion', score: 79, saves: '290 kg' },
    { name: 'Lucas DuPont', email: 'lucas.dupont@paris.fr', status: 'Eco Starter', score: 68, saves: '180 kg' },
  ]);
  const [newChallengeTitle, setNewChallengeTitle] = useState('');
  const [newChallengeGp, setNewChallengeGp] = useState(150);

  // Reports
  const [reportPeriod, setReportPeriod] = useState<'weekly' | 'monthly' | 'annual'>('weekly');
  const [showReportModal, setShowReportModal] = useState(false);

  // Auto score calculator
  useEffect(() => {
    if (entries.length > 0) {
      const totalCarbon = entries.reduce((acc, curr) => acc + curr.co2e, 0);
      const calculatedScore = Math.max(12, Math.min(98, Math.round(100 - (totalCarbon * 0.4))));
      setUserScore(calculatedScore);
    }
  }, [entries]);

  // Match subcategory automatically
  useEffect(() => {
    if (logCategory === 'Transport') setLogSubCategory('car');
    else if (logCategory === 'Food') setLogSubCategory('meat');
    else if (logCategory === 'Energy') setLogSubCategory('electricity');
    else if (logCategory === 'Water') setLogSubCategory('dailyUsage');
    else if (logCategory === 'Shopping') setLogSubCategory('clothing');
    else if (logCategory === 'Waste') setLogSubCategory('plastic');
  }, [logCategory]);

  const handleLoginSuccess = (username: string, email: string) => {
    const normalizedEmail = email.toLowerCase();
    setCurrentUser({ username, email });
    const savedProfile = localStorage.getItem(`eco_profile_${normalizedEmail}`);
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        setProfile(null);
      }
      setSession('dashboard');
    } else {
      setSession('onboarding');
    }
    setAlerts(prev => [
      { id: 'al-welcome', text: `Welcome back, ${username}! Your localized eco tracker is initialized.`, time: 'Just now', read: false },
      ...prev
    ]);
  };

  const handleStartOnboarding = () => {
    if (currentUser) {
      setSession('onboarding');
    } else {
      setSession('auth');
    }
  };

  const handleCompleteOnboarding = (userProfile: UserProfile) => {
    const isFirstTime = !profile;
    setProfile(userProfile);
    setSession('dashboard');
    
    if (isFirstTime) {
      // Seed initial logs optimized for their answers
      const onboardingLogs: CarbonEntry[] = [
        { id: 'ob1', timestamp: new Date().toISOString(), category: 'Transport', subCategory: userProfile.vehicle.includes('suv') ? 'car' : 'metro', value: 25, co2e: userProfile.vehicle.includes('suv') ? 5.0 : 1.0 },
        { id: 'ob2', timestamp: new Date().toISOString(), category: 'Food', subCategory: userProfile.foodHabits.includes('heavy') ? 'meat' : 'vegetarian', value: 3, co2e: userProfile.foodHabits.includes('heavy') ? 18.0 : 2.4 },
      ];
      setEntries(prev => [...onboardingLogs, ...prev]);
    }
    
    setAlerts(prev => [
      { id: 'ob-al', text: isFirstTime ? `Profile set up successfully for ${userProfile.country}! Your baseline estimates are locked in.` : `Profile updated successfully! New factors applied.`, time: 'Now', read: false },
      ...prev
    ]);
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const factorMap = CARBON_FACTORS[logCategory] as Record<string, number>;
    const rate = factorMap[logSubCategory] || 1.0;
    const computedCo2 = Number((logValue * rate).toFixed(2));

    const newEntry: CarbonEntry = {
      id: Math.random().toString(),
      timestamp: new Date().toISOString(),
      category: logCategory,
      subCategory: logSubCategory,
      value: logValue,
      co2e: computedCo2
    };

    setEntries(prev => [newEntry, ...prev]);
    setGreenPoints(prev => prev + 50);
    setUserXP(prev => prev + 30);

    setAlerts(prev => [
      { id: Math.random().toString(), text: `New daily activity logged! Added 50 Green Points.`, time: 'Just now', read: false },
      ...prev
    ]);

    setLogValue(12); // reset slightly
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentMessage.trim()) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: currentMessage,
      timestamp: new Date().toLocaleTimeString()
    };

    const updatedHistory = [...coachingHistory, userMsg];
    setCoachingHistory(updatedHistory);
    setCurrentMessage('');
    setChatLoading(true);

    try {
      const response = await fetch('/api/gemini/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: profile || { age: '28', country: 'India', goals: 'Reduction' },
          messages: updatedHistory.slice(-8)
        })
      });

      if (!response.ok) throw new Error('API Coach returned error');
      const data = await response.json();

      setCoachingHistory(prev => [...prev, {
        role: 'assistant',
        content: data.text,
        timestamp: new Date().toLocaleTimeString()
      }]);
    } catch (err: any) {
      console.warn('AI Coach chat call failed, triggering local fallback response:', err);
      // Premium offline fallback responses in simpler wording
      const msgLower = userMsg.content.toLowerCase();
      let replyContent = '';

      if (msgLower.includes('car') || msgLower.includes('ride') || msgLower.includes('travel')) {
        replyContent = `**Hi Eco Champion!** 🚘\n\nTravelling takes up a lot of our weekly greenhouse gases! Here are 3 simple ways to lower your emissions:\n\n1. **Carpool with friends**: Sharing rides 2 days a week cuts down travel pollution by **25%** and saves pocket gas money.\n2. **Drive smoothly**: Sudden acceleration consumes up to **10% more fuel**. Gentle pacing saves carbon and is safer!\n3. **Quick walk/cycle check**: If your destination is under 2km, give walking or cycling a try! It is healthy and burns zero fuel.`;
      } else if (msgLower.includes('meat') || msgLower.includes('diet') || msgLower.includes('food') || msgLower.includes('eat')) {
        replyContent = `**Greetings Eco Champion!** 🥦\n\nOur diet has an incredible power to save the ecosystem! Consider these 3 micro changes to make a big difference:\n\n1. **Try Veggie dinners**: Replacing red meat with delicious local vegetable stews, chicken, or lentils just 3 times a week saves about **280 kg of CO₂** a year!\n2. **Save leftover food**: Throwing away organic kitchen scraps creates methane in landfills. Saving portions properly cuts out bad gases.\n3. **Buy seasonal**: Purchase vegetables from local markets. It saves long transportation commutes.`;
      } else {
        replyContent = `**Keep up the great work, Eco Champion!** 🎖️\n\nEach small daily routine is extremely valuable. Here are 3 simple household tips to save power and earn credits:\n\n1. **Use high-efficiency LEDs**: Swapping regular bulbs to LEDs reduces electricity usage by **75%**!\n2. **Unplug offline adapters**: Unused chargers consume phantom power. Toggle power strips off when heading to sleep.\n3. **Fast showers**: Shortening showers by 2 minutes reduces warm water boiler power loads, saving **15 kg of carbon** each month.`;
      }

      setCoachingHistory(prev => [...prev, {
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString()
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleReceiptFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScannerFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScannerImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTriggerReceiptUrlScan = async (sourceType: 'file' | 'grocery' | 'apple') => {
    setScannerLoading(true);
    setScanResult(null);

    let carryBase64 = scannerImageBase64;
    if (sourceType === 'grocery') {
      carryBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    } else if (sourceType === 'apple') {
      carryBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M5QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    }

    try {
      const response = await fetch('/api/gemini/scan-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: carryBase64 || 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=' })
      });

      if (!response.ok) throw new Error('Receipt scan error');
      const data = await response.json();
      setScanResult(data);

      if (data.items && data.items.length > 0) {
        const parsedLogs: CarbonEntry[] = data.items.map((it: any) => ({
          id: Math.random().toString(),
          timestamp: new Date().toISOString(),
          category: it.category || 'Shopping',
          subCategory: it.name.substring(0, 20),
          value: it.quantity || 1,
          co2e: it.co2WeightKg || 1.2
        }));

        setEntries(prev => [...parsedLogs, ...prev]);
        setGreenPoints(prev => prev + 120);

        setAlerts(prev => [
          { id: Math.random().toString(), text: `Scan complete! Logged shopping items from ${data.merchant || 'Merchant'}. Gained +120 points!`, time: 'Just now', read: false },
          ...prev
        ]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setScannerLoading(false);
    }
  };

  const handleClaimGP = (id: string, award: number, xp: number) => {
    setChallenges(prev => prev.map(c => c.id === id ? { ...c, claimed: true, completed: true } : c));
    setGreenPoints(prev => prev + award);
    setUserXP(prev => prev + xp);

    // Dynamic badge progression
    if (greenPoints + award >= 2650) {
      setBadges(prev => prev.map(b => b.id === 'b3' ? { ...b, unlocked: true, unlockedAt: 'Today' } : b));
      setAlerts(prev => [
        { id: 'badge-lock-b3', text: '🏆 Badge Unlocked: POWER GUARDIAN!', time: 'Just now', read: false },
        ...prev
      ]);
    }
  };

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChallengeTitle.trim()) return;

    const customChallenge: Challenge = {
      id: Math.random().toString(),
      title: newChallengeTitle,
      description: 'Custom community target logged by admin.',
      gpAward: newChallengeGp,
      xpAward: Math.round(newChallengeGp / 2),
      completed: false,
      claimed: false,
      period: 'daily'
    };

    setChallenges(prev => [customChallenge, ...prev]);
    setAlerts(prev => [
      { id: Math.random().toString(), text: `Custom weekly community action project "${newChallengeTitle}" uploaded successfully!`, time: 'Just now', read: false },
      ...prev
    ]);
    setNewChallengeTitle('');
  };

  const handleLogout = () => {
    localStorage.removeItem('eco_user_session');
    setCurrentUser(null);
    setProfile(null);
    setSession('landing');
  };

  // Calculations
  const computedMonthlyCo2 = Math.round(entries.reduce((a,c) => a+c.co2e, 0) * 4.3);
  const computedCo2Saved = Math.round(entries.length * 3.4);
  const computedPercentGoals = Math.min(100, Math.round((computedCo2Saved / 40) * 100));
  const computedXPLevel = userXP >= 1200 ? 'Green Champion' : 'Eco Explorer';

  const categoriesList = ['Transport', 'Food', 'Energy', 'Water', 'Shopping', 'Waste'];
  const breakdownData = categoriesList.map((cat, idx) => {
    const total = entries.filter(e => e.category === cat).reduce((acc, curr) => acc + curr.co2e, 0);
    return {
      name: cat,
      value: Number(total.toFixed(1)),
      color: ['#10b981', '#14b8a6', '#06b6d4', '#60a5fa', '#f59e0b', '#f87171'][idx]
    };
  }).filter(v => v.value > 0);

  const defaultBreakdown = [
    { name: 'Transport', value: 34, color: '#10b981' },
    { name: 'Food', value: 24, color: '#14b8a6' },
    { name: 'Energy', value: 18, color: '#06b6d4' },
    { name: 'Shopping', value: 24, color: '#f59e0b' }
  ];

  const pieDataToUse = breakdownData.length > 0 ? breakdownData : defaultBreakdown;

  // Generate dynamic trendHistoryData based on user carbon entries over the last 7 days
  const trendHistoryData = Array.from({ length: 7 }).map((_, index) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - index));
    const dayStr = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateKey = d.toISOString().split('T')[0];

    const dayEntries = entries.filter(e => {
      try {
        const entryDate = new Date(e.timestamp).toISOString().split('T')[0];
        return entryDate === dateKey;
      } catch (err) {
        return false;
      }
    });

    const totalCO2OfCategory = dayEntries.reduce((acc, curr) => acc + curr.co2e, 0);
    // Dynamic savings based on logged eco actions and a baseline
    const daySavings = Math.round(dayEntries.length * 4.2 + (totalCO2OfCategory > 0 ? 15 - totalCO2OfCategory * 0.2 : 5));

    return {
      name: dayStr,
      Transport: Number(totalCO2OfCategory.toFixed(1)),
      Savings: Number(Math.max(0, daySavings).toFixed(1))
    };
  });

  // Simulator scenario calculations
  const simSavingsCo2 = Math.round(
    ((5 - simCarTrips) * 4 * 52 * 0.2) + 
    ((6 - simMeatMeals) * 52 * 5.8) + 
    (simSmartThermostat ? 115 : 0) + 
    (simLedUpgrade ? 60 : 0)
  );
  const simSavingsMoney = Math.round(simSavingsCo2 * 0.15 + (simSmartThermostat ? 140 : 0));
  const simTreesEquiv = Math.max(0, Math.round(simSavingsCo2 / 22));
  const simFutureScore = Math.min(99, userScore + Math.round(simSavingsCo2 / 40));

  const forecastChartData = [
    { name: 'Mar', MyCO2: 380, GoalBaseline: 420 },
    { name: 'Apr', MyCO2: 350, GoalBaseline: 410 },
    { name: 'May', MyCO2: 310, GoalBaseline: 410 },
    { name: 'Jun (Now)', MyCO2: computedMonthlyCo2 || 300, GoalBaseline: 400 },
    { name: 'Jul (Forecast)', MyCO2: Math.round((computedMonthlyCo2 || 300) * 0.88), ExpectedPath: Math.round((computedMonthlyCo2 || 300) * 0.8) },
    { name: 'Aug (Forecast)', MyCO2: Math.round((computedMonthlyCo2 || 300) * 0.8), ExpectedPath: Math.round((computedMonthlyCo2 || 300) * 0.68) },
  ];

  const isLight = theme === 'light';

  if (session === 'landing') {
    return (
      <LandingPage 
        onStart={handleStartOnboarding} 
        onOpenLogin={() => setSession('auth')} 
        theme={theme} 
        setTheme={setTheme}
        username={currentUser?.username}
      />
    );
  }

  if (session === 'auth') {
    return (
      <AuthScreen 
        onLoginSuccess={handleLoginSuccess} 
        theme={theme} 
        setTheme={setTheme} 
        onBack={() => setSession('landing')}
      />
    );
  }

  if (session === 'onboarding') {
    return (
      <OnboardingWizard 
        onComplete={handleCompleteOnboarding} 
        theme={theme} 
        setTheme={setTheme}
        onBack={() => setSession('landing')}
        initialProfile={profile}
      />
    );
  }

  return (
    <div id="master-panel" className={`min-h-screen flex flex-col transition-colors duration-300 ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
      
      {/* TOP UNIVERSAL NAVIGATION BAR */}
      <header className={`sticky top-0 z-40 border-b h-20 px-6 sm:px-8 flex items-center justify-between backdrop-blur-xl transition-colors ${isLight ? 'bg-white/80 border-slate-200' : 'bg-slate-950/80 border-white/5'}`}>
        <div 
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center space-x-3 cursor-pointer group hover:opacity-85 transition-opacity"
          title="Return to home dashboard"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Leaf className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <span className={`font-extrabold text-lg group-hover:text-emerald-500 transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>EcoSphere</span>
            <span className="text-emerald-500 font-extrabold ml-1 uppercase text-xs px-2 py-0.5 rounded bg-emerald-500/10">App</span>
          </div>
        </div>

        {/* Header interactive controls */}
        <div className="flex items-center space-x-4">
          <div className={`hidden lg:flex items-center space-x-2 py-1.5 px-3.5 rounded-full border text-xs font-semibold ${isLight ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-slate-900 border-white/5 text-slate-400'}`}>
            <Flame className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span>Daily Streak: {streak} Days 🔥</span>
          </div>

          <div className={`hidden lg:flex items-center space-x-2 py-1.5 px-3.5 rounded-full border text-xs font-semibold ${isLight ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-slate-900 border-white/5 text-slate-400'}`}>
            <Award className="w-4 h-4 text-emerald-500" />
            <span>Score: {userScore}/100</span>
          </div>

          <div className={`hidden lg:flex items-center space-x-2 py-1.5 px-3.5 rounded-full border text-xs font-bold ${isLight ? 'bg-slate-100 border-slate-200 text-emerald-700' : 'bg-slate-900 border-white/5 text-emerald-400'}`}>
            <span>Points: {greenPoints} GP</span>
          </div>

          {/* Theme Mode Toggle Button */}
          <button
            onClick={() => setTheme(isLight ? 'dark' : 'light')}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${isLight ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200' : 'bg-slate-900 border-white/5 text-slate-300 hover:border-emerald-500/20'}`}
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* Alert Ticker Bell */}
          <div className="relative">
            <button 
              onClick={() => setIsAlertOpen(!isAlertOpen)}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${isLight ? 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600' : 'bg-slate-900 border-white/5 hover:border-emerald-500/20 text-slate-400'}`}
            >
              <Bell className="w-4 h-4" />
              {alerts.filter(a => !a.read).length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              )}
            </button>
            
            {isAlertOpen && (
              <div className={`absolute right-0 mt-3 w-80 rounded-2xl border p-4 shadow-2xl z-50 space-y-3 ${isLight ? 'bg-white border-slate-200 shadow-slate-200 text-slate-850' : 'bg-slate-900 border-white/10 shadow-black'}`}>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">My Platform Alerts</span>
                  <button onClick={() => setAlerts(prev => prev.map(a => ({...a, read: true})))} className="text-[10px] text-emerald-500 hover:underline">Mark all read</button>
                </div>
                <div className="space-y-2 max-h-[220px] overflow-y-auto">
                  {alerts.map(a => (
                    <div key={a.id} className={`p-2.5 rounded-xl text-xs space-y-1 border ${a.read ? 'bg-slate-50 border-slate-150' : 'bg-emerald-500/5 border-emerald-500/20 text-emerald-700'}`}>
                      <p className={`leading-snug ${isLight ? 'text-slate-800' : 'text-slate-205'}`}>{a.text}</p>
                      <span className="text-[9px] text-slate-400 block text-right font-mono font-medium">{a.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-l h-8 border-slate-200/50 mx-1 hidden sm:block" />

          {/* User Status Profile badge */}
          <div className="hidden sm:flex items-center space-x-2.5 text-left py-1.5 px-3 rounded-full border border-slate-200/40 dark:border-white/5 bg-slate-500/5 backdrop-blur-sm shadow-sm">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center relative ${
              isLight ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-500/10 text-emerald-400'
            }`}>
              <User className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-xs">
              <span className={`font-bold block ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>@{currentUser?.username || 'user'}</span>
              <span className="text-[10px] text-slate-400 font-semibold block">Eco Score: {userScore}</span>
            </div>
          </div>

          <button 
            onClick={handleLogout}
            className={`flex items-center space-x-1.5 py-2.5 px-4 rounded-xl border text-xs cursor-pointer transition-colors ${
              isLight 
                ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700' 
                : 'bg-slate-900 hover:bg-slate-800 border-white/5 text-slate-400'
            }`}
            title="Log Out of EcoSphere"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* BODY COLUMN PANEL */}
      <div className="flex-1 flex flex-col md:flex-row items-stretch">
        
        {/* SIDEBAR NAVIGATION TAB CONTROLLERS */}
        <aside className={`w-full md:w-64 border-r p-4 flex flex-col justify-between space-y-6 transition-colors ${isLight ? 'bg-white border-slate-200' : 'bg-slate-950 border-white/5'}`}>
          <nav className="space-y-1.5">
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-widest px-3 mb-2 block font-extrabold">My Workplace</span>
            
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'dashboard' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>My Dashboard</span>
            </button>

            <button 
              onClick={() => setActiveTab('log')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'log' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>Add Activity</span>
            </button>

            <button 
              onClick={() => setActiveTab('coach')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'coach' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>AI Eco Advisor</span>
            </button>

            <button 
              onClick={() => setActiveTab('roadmap')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'roadmap' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Savings Outlook</span>
            </button>

            <button 
              onClick={() => setActiveTab('scanner')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'scanner' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <ScanLine className="w-4 h-4" />
              <span>Scan Receipts</span>
            </button>

            <button 
              onClick={() => setActiveTab('community')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'community' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Eco Goals</span>
            </button>

            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'profile' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Unlocked Badges</span>
            </button>

            <button 
              onClick={() => setActiveTab('admin')}
              className={`w-full py-3 px-4 rounded-xl flex items-center space-x-3.5 text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'admin' 
                  ? 'bg-emerald-500/10 text-emerald-500 border-l-[3px] border-emerald-500' 
                  : `text-slate-400 hover:text-slate-900 ${isLight ? 'hover:bg-slate-100' : 'hover:bg-slate-900/60 hover:text-white'}`
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>App Preferences</span>
            </button>
          </nav>

          {/* Sidebar lower badges progress component */}
          <div className={`p-4 rounded-2xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/30 border-white/5'}`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[9px] text-slate-400 uppercase font-mono font-bold">My Rank</span>
              <span className="text-[9px] text-emerald-500 font-extrabold font-mono uppercase bg-emerald-500/10 py-0.5 px-2 rounded">{computedXPLevel}</span>
            </div>
            <div className={`h-1 w-full rounded-full overflow-hidden ${isLight ? 'bg-slate-200' : 'bg-slate-950'}`}>
              <div className="h-full bg-emerald-500" style={{ width: `${(userXP % 1000) / 10}%` }} />
            </div>
            <span className="text-[10px] text-slate-400 block text-right font-mono mt-1">{(userXP % 1000)} / 1000 XP metrics</span>
          </div>
        </aside>

        {/* ACTIVE SUB-MODULES CONTROLLER AND CONTENT DISPLAY */}
        <main className={`flex-1 overflow-y-auto p-6 space-y-8 relative transition-colors ${isLight ? 'bg-slate-50' : 'bg-slate-950/20'}`}>
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/[0.02] rounded-full blur-[140px] pointer-events-none" />
          
          {/* TAB 1: DASHBOARD PANEL */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>Eco Dashboard</h1>
                  <p className="text-slate-400 text-sm">See how your daily lifestyle choices shape your total ecological scorecard.</p>
                </div>
                <div className={`py-2 px-4 text-xs font-mono rounded-xl border flex items-center space-x-1.5 transition-colors ${isLight ? 'bg-white border-slate-200 text-slate-600' : 'bg-slate-900 border-white/5 text-slate-400'}`}>
                  <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                  <span>ECO DASHBOARD CORE ACTIVE</span>
                </div>
              </div>

              {/* KPI CARD row grids */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
                
                {/* Score panel */}
                <div className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden group ${isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-md' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
                  <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">My Score</span>
                    <div className={`text-3xl font-black mt-1 ${isLight ? 'text-slate-900' : 'text-white'} group-hover:text-emerald-500 transition-colors`}>{userScore} / 100</div>
                  </div>
                  <span className="text-[11px] text-emerald-500 font-bold block mt-4">✓ Great Standing</span>
                </div>

                {/* Monthly emission calculations */}
                <div className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden group ${isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-md' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">Monthly CO₂</span>
                    <div className={`text-3xl font-black mt-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>{computedMonthlyCo2} kg</div>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-4 leading-none block">Estimated footprint rate</span>
                </div>

                {/* CO2 Savings sum */}
                <div className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden group ${isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-md' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">CO₂ Saved</span>
                    <div className="text-3xl font-black text-emerald-500 mt-1">-{computedCo2Saved} kg</div>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-4 font-mono">Equal to {Math.max(1, Math.round(computedCo2Saved / 22))} trees planted!</span>
                </div>

                {/* Rank title */}
                <div className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden group ${isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-md' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">Role Tier</span>
                    <div className={`text-lg font-extrabold mt-1 truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>{computedXPLevel}</div>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-4 font-mono">{userXP} XP total</span>
                </div>

                {/* Goal indicator percentages */}
                <div className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden group ${isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-md' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">Goal Progress</span>
                    <div className="text-3xl font-black text-blue-500 mt-1">{computedPercentGoals}%</div>
                  </div>
                  <div className={`w-full h-1 rounded-full overflow-hidden mt-4 ${isLight ? 'bg-slate-100' : 'bg-slate-950'}`}>
                    <div className="bg-blue-500 h-full" style={{ width: `${computedPercentGoals}%` }} />
                  </div>
                </div>

                {/* XP points balance */}
                <div className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden group ${isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-md' : 'bg-slate-900/60 border-white/5 hover:border-emerald-500/20'}`}>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">My Green Points</span>
                    <div className="text-3xl font-black text-emerald-500 mt-1">{greenPoints} GP</div>
                  </div>
                  <button onClick={() => setActiveTab('community')} className="text-[11px] text-emerald-500 font-bold hover:underline font-mono text-left mt-4">Redeem prizes →</button>
                </div>
              </div>

              {/* CORE CHARTS: TREND AND RATIO MAPS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Historical timeline logs trend area */}
                <div className={`lg:col-span-8 p-6 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                  <div>
                    <h3 className={`text-base font-extrabold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Timeline of My Savings</h3>
                    <p className="text-xs text-slate-400">See your emission logs and carbon savings over this week.</p>
                  </div>

                  <div className="h-80 w-full text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendHistoryData}>
                        <defs>
                          <linearGradient id="colorTransport" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={isLight ? "#e2e8f0" : "#1e293b"} />
                        <XAxis dataKey="name" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip contentStyle={{ backgroundColor: isLight ? '#ffffff' : '#0f172a', borderColor: isLight ? '#cbd5e1' : '#1e293b', color: isLight ? '#0f172a' : '#cbd5e1' }} />
                        <Legend />
                        <Area type="monotone" dataKey="Transport" name="Carbon Output (kg)" stroke="#10b981" fillOpacity={1} fill="url(#colorTransport)" />
                        <Area type="monotone" dataKey="Savings" name="Green Saved (kg)" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSavings)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Donut break distribution */}
                <div className={`lg:col-span-4 p-6 rounded-3xl border flex flex-col justify-between space-y-6 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                  <div>
                    <h3 className={`text-base font-extrabold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Where my CO₂ comes from</h3>
                    <p className="text-xs text-slate-400">Relative category percentages</p>
                  </div>

                  <div className="h-44 w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieDataToUse}
                          innerRadius={60}
                          outerRadius={75}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {pieDataToUse.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: isLight ? '#ffffff' : '#0f172a', borderColor: isLight ? '#cbd5e1' : '#1e293b', color: isLight ? '#0f172a' : '#cbd5e1' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Footprint</span>
                      <span className={`text-lg font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>{entries.reduce((a,c) => a+c.co2e, 0).toFixed(1)} kg</span>
                    </div>
                  </div>

                  <div className={`space-y-2 border-t pt-4 ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
                    {pieDataToUse.map((v, i) => (
                      <div key={i} className="flex justify-between items-center text-xs">
                        <div className="flex items-center space-x-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: v.color }} />
                          <span className={`${isLight ? 'text-slate-600' : 'text-slate-300'} font-medium`}>{v.name}</span>
                        </div>
                        <span className={`font-mono font-bold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{v.value} kg CO₂</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CALENDAR commits display */}
              <div className={`p-6 rounded-3xl border space-y-4 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                <div>
                  <h3 className={`text-base font-extrabold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>My Tracking History Calendar</h3>
                  <p className="text-xs text-slate-400">Your active tracking streak calendar.</p>
                </div>
                <div className="grid grid-cols-7 sm:grid-cols-24 gap-1.5 pt-4">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`aspect-square rounded-md border flex items-center justify-center transition-colors hover:border-emerald-400/40 relative group ${
                        i % 7 === 0 
                          ? 'bg-emerald-500/30' 
                          : i % 5 === 0 
                            ? 'bg-emerald-500/10' 
                            : i % 3 === 0 
                              ? 'bg-emerald-500/20' 
                              : isLight ? 'bg-slate-100 border-slate-200' : 'bg-slate-950 border-white/5'
                      }`}
                    >
                      <div className="hidden group-hover:block absolute bottom-full mb-1 bg-slate-950 text-white text-[9px] py-1 px-2 rounded z-20 whitespace-nowrap text-emerald-400 font-mono">
                        Week {Math.ceil((i+1)/7)}: {i % 5 === 0 ? 'Logged activity' : 'In range'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* COACH CHECKS ADVICE ACCENTS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
                
                {/* AI advice spotlight card */}
                <div className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-emerald-500">
                      <Sparkles className="w-5 h-5" />
                      <h4 className="text-xs font-bold uppercase tracking-widest font-mono">AI Companion Pro tip</h4>
                    </div>
                    <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      Diet makes up most of daily energy emissions. Switching just **3 chicken dinners** per week to vegetarian stews lowers your footprint by **340 kg of greenhouse gases** a year.
                    </p>
                  </div>
                  <div className={`pt-4 border-t flex justify-between text-xs font-mono ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
                    <span className="text-slate-400 font-medium">Largest sector: Transport</span>
                    <button onClick={() => setActiveTab('coach')} className="text-emerald-500 font-bold hover:underline cursor-pointer">Ask AI assistant →</button>
                  </div>
                </div>

                {/* Quick challenge log card */}
                <div className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 ${isLight ? 'bg-emerald-50/50 border-emerald-200' : 'bg-emerald-500/[0.02] border-emerald-500/10'}`}>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-emerald-500">
                      <Zap className="w-5 h-5 animate-pulse" />
                      <h4 className="text-xs font-bold uppercase tracking-widest font-mono">Today's Quick Eco Tip</h4>
                    </div>
                    <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      Upgrading standard lightbulbs in the foyer to LEDs consumes **75% less electricity** and lasts 25x longer. Tap below to log this upgrade immediately!
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => {
                      const factorMap = CARBON_FACTORS['Energy'] as Record<string, number>;
                      const offset = 10 * factorMap['lighting'];
                      const mockEntry: CarbonEntry = {
                        id: Math.random().toString(),
                        timestamp: new Date().toISOString(),
                        category: 'Energy',
                        subCategory: 'Home LED Upgrade',
                        value: 10,
                        co2e: offset
                      };
                      setEntries(prev => [mockEntry, ...prev]);
                      setGreenPoints(prev => prev + 150);
                      setAlerts(prev => [
                        { id: Math.random().toString(), text: 'Foyer LED upgrade completed successfully! +150 Green Points saved.', time: 'Just now', read: false },
                        ...prev
                      ]);
                    }}
                    className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all uppercase self-start cursor-pointer shadow-md shadow-emerald-500/15"
                  >
                    Mark LED upgrade complete (+150 GP)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LOG BEHAVIORS FORM PANEL */}
          {activeTab === 'log' && (
            <div className="space-y-8 max-w-4xl">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Add Daily Activity</h1>
                <p className="text-slate-400 text-sm font-light">Choose what you did today to compute your points instantly.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Form log selector card */}
                <form onSubmit={handleAddLog} className={`lg:col-span-7 p-6 sm:p-8 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  
                  {/* Category select block */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">1. Select Category</label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {categoriesList.map(cat => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setLogCategory(cat as any)}
                          className={`py-3.5 px-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                            logCategory === cat 
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500 shadow-sm' 
                              : isLight ? 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100' : 'bg-slate-950 text-slate-400 border-white/5 hover:border-white/10'
                          }`}
                        >
                          <span className="block text-base mb-1.5 text-center">
                            {cat === 'Transport' && '🚗'}
                            {cat === 'Food' && '🍏'}
                            {cat === 'Energy' && '💡'}
                            {cat === 'Water' && '💧'}
                            {cat === 'Shopping' && '🛍️'}
                            {cat === 'Waste' && '♻️'}
                          </span>
                          <span>{cat}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sub-Category option */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">2. What specific activity did you do?</label>
                    <select
                      value={logSubCategory}
                      onChange={(e) => setLogSubCategory(e.target.value)}
                      className={`w-full p-4 rounded-xl border focus:border-emerald-500 text-sm transition-all focus:outline-none ${
                        isLight 
                          ? 'bg-slate-50 border-slate-200 text-slate-900' 
                          : 'bg-slate-950 border-white/10 text-slate-100'
                      }`}
                    >
                      {logCategory === 'Transport' && (
                        <>
                          <option value="car">Gasoline SUV / Large Car (0.20 kg / km)</option>
                          <option value="bike">Bicycle / Cycle commuted (-0.15 kg / km offset)</option>
                          <option value="bus">Standard Public Commuter Bus (0.05 kg / km)</option>
                          <option value="train">Regular train transit (0.03 kg / km)</option>
                          <option value="flight">Aero Travel Passenger Flight (0.12 kg / km)</option>
                        </>
                      )}
                      {logCategory === 'Food' && (
                        <>
                          <option value="meat">Meat Heavy Food or Steak (6.0 kg per portion)</option>
                          <option value="vegetarian">Vegetarian Food (0.8 kg per portion)</option>
                          <option value="vegan">Vegan / Plant-based Meal (0.5 kg per portion)</option>
                          <option value="chicken">Poultry or Seafood (1.8 kg per portion)</option>
                        </>
                      )}
                      {logCategory === 'Energy' && (
                        <>
                          <option value="electricity">Regular Utility power consumption (0.45 kg / kWh)</option>
                          <option value="solar">Rooftop Solar power offset system (-0.02 kg / kWh)</option>
                          <option value="ac">Running Air Conditioner (1.6 kg / hr)</option>
                        </>
                      )}
                      {logCategory === 'Water' && (
                        <>
                          <option value="dailyUsage">Regular shower or faucet liters (0.005 kg / liter)</option>
                          <option value="conserving">Water saving routine action (-0.12 kg offset)</option>
                        </>
                      )}
                      {logCategory === 'Shopping' && (
                        <>
                          <option value="clothing">Garment or Fast Fashion clothing (15.0 kg / unit)</option>
                          <option value="electronics">Smartphone, tablet or laptop hardware (110.0 kg / unit)</option>
                          <option value="onlineOrder">Delivery package shipping parcel cargo (1.8 kg / box)</option>
                        </>
                      )}
                      {logCategory === 'Waste' && (
                        <>
                          <option value="plastic">Trash bag of single-use plastics (1.4 kg / kg)</option>
                          <option value="recycling">Recycling sorting log (-0.5 kg offset)</option>
                          <option value="composting">Composting kitchen food scrap log (-0.4 kg offset)</option>
                        </>
                      )}
                    </select>
                  </div>

                  {/* Range adjust */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-mono font-semibold text-slate-450">
                      <span>3. How much?</span>
                      <span className="text-emerald-500 font-bold">
                        {logValue} {logCategory === 'Transport' ? 'kilometers' : logCategory === 'Food' ? 'meals' : logCategory === 'Energy' ? 'kWh / hours' : logCategory === 'Water' ? 'liters' : logCategory === 'Shopping' ? 'items' : 'kilograms'}
                      </span>
                    </div>

                    <input 
                      type="range"
                      min="1"
                      max={logCategory === 'Water' ? '250' : '100'}
                      value={logValue}
                      onChange={(e) => setLogValue(Number(e.target.value))}
                      className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-emerald-500/20 accent-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 active:scale-95 transition-all text-xs uppercase tracking-wider cursor-pointer shadow-md shadow-emerald-500/15"
                  >
                    Save Activity Log (+50 GP / +30 XP)
                  </button>
                </form>

                {/* Sidebar entries list preview */}
                <div className={`lg:col-span-5 p-6 rounded-3xl border flex flex-col justify-between space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Recent Logs Ledger</h3>
                    <div className="divide-y divide-slate-150 max-h-[300px] overflow-y-auto space-y-3">
                      {entries.map(ent => (
                        <div key={ent.id} className="pt-3 flex justify-between items-center text-xs">
                          <div className="space-y-0.5">
                            <span className={`font-bold block ${isLight ? 'text-slate-800' : 'text-slate-200'} capitalize`}>{ent.category}</span>
                            <span className="text-slate-400 text-[10px] font-mono capitalize">{ent.subCategory} ({ent.value})</span>
                          </div>
                          <span className={`font-mono font-bold ${ent.co2e < 0 ? 'text-blue-500' : 'text-emerald-500'}`}>
                            {ent.co2e < 0 ? '' : '+'}{ent.co2e} kg CO₂
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`p-4 rounded-2xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-white/5'} space-y-2`}>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Total Daily Output</span>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Gross carbon total</span>
                      <span className={`font-mono font-bold ${isLight ? 'text-slate-800' : 'text-white'}`}>{entries.reduce((a,c) => a+c.co2e, 0).toFixed(1)} kg CO₂</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: AI COACH & SANDBOX PANEL */}
          {activeTab === 'coach' && (
            <div className="space-y-8">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>AI Assistant Chat & Simulator</h1>
                <p className="text-slate-400 text-sm">Ask queries about lowering your bills or simulated lifestyle habit changes below.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Friendly AI chat interface */}
                <div className={`lg:col-span-6 p-6 rounded-3xl border flex flex-col justify-between h-[520px] ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200/50">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Chatting with AI Eco Coach</span>
                    </div>
                  </div>

                  {/* Scroller logs */}
                  <div className="flex-1 overflow-y-auto space-y-4 my-4 pr-2 text-xs">
                    {coachingHistory.map((m, i) => (
                      <div key={i} className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap max-w-[85%] ${m.role === 'user' ? 'bg-emerald-500/10 text-slate-800 border border-emerald-500/20 ml-auto' : 'bg-slate-50 border border-slate-100 text-slate-700'}`}>
                        {m.content}
                      </div>
                    ))}
                    {chatLoading && (
                      <div className="text-slate-400 italic block animate-pulse">
                        Asking AI Eco Coach details...
                      </div>
                    )}
                  </div>

                  {/* Form input */}
                  <form onSubmit={handleSendChat} className="flex space-x-3 pt-3 border-t border-slate-250">
                    <input 
                      type="text" 
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      placeholder="e.g. Give 3 quick rules to cut refrigerator power use..."
                      className={`flex-1 p-3.5 rounded-xl border text-xs focus:border-emerald-500 focus:outline-none focus:ring-0 ${
                        isLight 
                          ? 'bg-slate-50 border-slate-200 text-slate-900' 
                          : 'bg-slate-950 border-white/10 text-slate-100'
                      }`}
                    />
                    <button 
                      type="submit"
                      className="p-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer shadow-md"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                {/* Sandbox slider sliders */}
                <div className={`lg:col-span-6 p-6 rounded-3xl border flex flex-col justify-between space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  <div>
                    <h3 className={`text-base font-extrabold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Daily Lifestyle Habits Simulator</h3>
                    <p className="text-xs text-slate-400">Sliding these knobs estimates potential utility cuts before applying them.</p>
                  </div>

                  {/* Controls list */}
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="font-semibold text-slate-500">Weekly Private Car Rides</span>
                        <span className="text-emerald-500 font-bold">{simCarTrips} rides / wk</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="10" 
                        value={simCarTrips}
                        onChange={(e) => setSimCarTrips(Number(e.target.value))}
                        className="w-full bg-emerald-500/10 h-1.5 rounded accent-emerald-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="font-semibold text-slate-500">Meat Dinners per Week</span>
                        <span className="text-emerald-500 font-bold">{simMeatMeals} dinners</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="14" 
                        value={simMeatMeals}
                        onChange={(e) => setSimMeatMeals(Number(e.target.value))}
                        className="w-full bg-emerald-500/10 h-1.5 rounded accent-emerald-500"
                      />
                    </div>

                    <div className={`flex items-center justify-between p-3.5 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-white/5'}`}>
                      <span className={`text-xs font-bold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Use Smart Eco Thermostat limits</span>
                      <button 
                        onClick={() => setSimSmartThermostat(!simSmartThermostat)}
                        className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${simSmartThermostat ? 'bg-emerald-500' : 'bg-slate-300'}`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-slate-950 transition-all ${simSmartThermostat ? 'left-6' : 'left-0.5'}`} />
                      </button>
                    </div>

                    <div className={`flex items-center justify-between p-3.5 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-white/5'}`}>
                      <span className={`text-xs font-bold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Swap foyer lighting to high-efficiency LED</span>
                      <button 
                        onClick={() => setSimLedUpgrade(!simLedUpgrade)}
                        className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${simLedUpgrade ? 'bg-emerald-500' : 'bg-slate-300'}`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-slate-950 transition-all ${simLedUpgrade ? 'left-6' : 'left-0.5'}`} />
                      </button>
                    </div>
                  </div>

                  {/* Output Shield */}
                  <div className={`p-5 rounded-2xl border text-center space-y-4 ${isLight ? 'bg-slate-50 border-emerald-500/25' : 'bg-slate-950 border-emerald-500/10'}`}>
                    <div>
                      <span className="text-[10px] text-emerald-500 uppercase tracking-widest font-mono font-extrabold">Simulated savings timeline</span>
                      <div className={`text-3xl font-extrabold mt-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>-{simSavingsCo2} kg CO₂ / year</div>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-light">Equivalent to planting {simTreesEquiv} mature tree offsets annually!</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200/50 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Future Score Estimation</span>
                        <span className="text-emerald-500 font-black">{simFutureScore} / 100</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Estimated pocket savings</span>
                        <span className={`font-mono font-bold block ${isLight ? 'text-slate-900' : 'text-slate-205'}`}>₹{simSavingsMoney} / yr</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: ROADMAP SAVINGS OUTLOOK */}
          {activeTab === 'roadmap' && (
            <div className="space-y-8">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Savings Outlook & Forecast</h1>
                <p className="text-slate-400 text-sm font-light">Review predicted future emission paths mapped against carbon reduction plans.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Recharts Forecast visualizer */}
                <div className={`lg:col-span-8 p-6 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                  <div>
                    <h3 className={`text-sm font-bold uppercase tracking-wider ${isLight ? 'text-slate-800' : 'text-white'}`}>Climate Projection Outlook</h3>
                    <p className="text-xs text-slate-400">Estimated next 3 months emissions against baseline targets</p>
                  </div>

                  <div className="h-80 w-full text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={forecastChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={isLight ? "#e2e8f0" : "#1e293b"} />
                        <XAxis dataKey="name" stroke="#64748b" />
                        <YAxis stroke="#64748b" strokeLabel="kg" />
                        <Tooltip contentStyle={{ backgroundColor: isLight ? '#ffffff' : '#0f172a', borderColor: isLight ? '#cbd5e1' : '#1e293b', color: isLight ? '#0f172a' : '#cbd5e1' }} />
                        <Legend />
                        <Line type="monotone" dataKey="MyCO2" name="My Calculated CO2 (kg)" stroke="#10b981" strokeWidth={3} />
                        <Line type="monotone" dataKey="GoalBaseline" name="Target Maximum limit" stroke="#94a3b8" strokeDasharray="5 5" />
                        <Line type="monotone" dataKey="ExpectedPath" name="Optimized Carbon Path" stroke="#3b82f6" strokeWidth={2} strokeDasharray="3 3"/>
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Milestone Lists checklist */}
                <div className={`lg:col-span-4 p-6 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                  <h3 className="text-xs font-bold text-slate-450 uppercase tracking-wider font-mono">My Upcoming Savings Checklist</h3>
                  
                  <div className="space-y-4 text-xs">
                    <div className={`flex items-start space-x-3 p-3.5 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-150' : 'bg-slate-950 border-white/5'}`}>
                      <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-500" />
                      <div className="space-y-0.5">
                        <span className={`font-bold block ${isLight ? 'text-slate-800' : 'text-white'}`}>LED Lightbulb Upgrade</span>
                        <span className="text-[10px] text-emerald-500 block font-mono">Saved -4.5kg CO2</span>
                      </div>
                    </div>

                    <div className={`flex items-start space-x-3 p-3.5 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-150' : 'bg-slate-950 border-white/5'}`}>
                      <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-500" />
                      <div className="space-y-0.5">
                        <span className={`font-bold block ${isLight ? 'text-slate-800' : 'text-white'}`}>Compost dinner green leftovers</span>
                        <span className="text-[10px] text-emerald-500 block font-mono">Saved -1.2kg CO2</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                      <input type="checkbox" className="mt-0.5 accent-emerald-500" />
                      <div className="space-y-0.5">
                        <span className={`font-bold block ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>Share carpool transit to work</span>
                        <span className="text-[10px] text-sky-500 block font-mono">Pending: Slashed 12kg of CO₂ / km</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: SCANNER PANEL */}
          {activeTab === 'scanner' && (
            <div className="space-y-8">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Photo Receipt Scanner</h1>
                <p className="text-slate-400 text-sm font-light">Take phone snapshots of grocery bills to log food items automatically with AI.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Scanner logic upload */}
                <div className={`lg:col-span-7 p-6 sm:p-8 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  
                  <div className="space-y-1.5 border-b pb-4 border-slate-200/50">
                    <h3 className={`text-base font-bold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>AI Receipt scan options</h3>
                    <p className="text-xs text-slate-400 font-light">Parses item quantities and carbon weights autonomously</p>
                  </div>

                  {/* Drag drop zone */}
                  <div className={`border-2 border-dashed p-8 rounded-2xl text-center space-y-4 hover:border-emerald-500/40 transition-colors ${isLight ? 'bg-slate-50 border-slate-250' : 'bg-slate-950 border-white/10'}`}>
                    <Upload className="w-10 h-10 text-emerald-500 mx-auto animate-pulse" />
                    <div>
                      <span className={`text-xs font-bold block ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>Drag shopping invoice snapshot here</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Supports PNG or JPEG images under 5MB</span>
                    </div>
                    
                    <input 
                      type="file" 
                      onChange={handleReceiptFileChange}
                      className="mx-auto text-xs text-slate-400 cursor-pointer" 
                    />
                  </div>

                  {/* Preset quick trials */}
                  <div className="space-y-2.5">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block font-mono">Or quick-test with ready baseline receipt mockups:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button 
                        onClick={() => handleTriggerReceiptUrlScan('grocery')}
                        className={`py-3 px-4 rounded-xl text-xs font-semibold border text-left cursor-pointer transition-all ${isLight ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100' : 'bg-slate-950 border-white/5 hover:border-emerald-500/20 text-slate-300'}`}
                      >
                        🥗 Whole Foods Market (Meat, Feta dairy)
                      </button>
                      <button 
                        onClick={() => handleTriggerReceiptUrlScan('apple')}
                        className={`py-3 px-4 rounded-xl text-xs font-semibold border text-left cursor-pointer transition-all ${isLight ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100' : 'bg-slate-950 border-white/5 hover:border-emerald-500/20 text-slate-300'}`}
                      >
                        📱 Apple Store invoice (Hardware hardware)
                      </button>
                    </div>
                  </div>

                  {scannerLoading && (
                    <div className="p-4 rounded-xl bg-emerald-500/5 text-xs text-slate-400 flex items-center space-x-2 animate-pulse border border-emerald-500/10">
                      <RefreshCw className="w-4 h-4 animate-spin text-emerald-500" />
                      <span>Gemini-flash is parsing items and cross-matching carbon index statistics...</span>
                    </div>
                  )}

                  {/* Result render */}
                  {scanResult && (
                    <div className={`rounded-2xl p-5 border space-y-4 ${isLight ? 'bg-slate-50 border-slate-250 shadow-inner' : 'bg-slate-950 border-emerald-500/20'}`}>
                      <div className="flex justify-between items-center text-xs border-b pb-3 border-slate-200/50">
                        <div>
                          <span className="text-slate-400 text-[9px] uppercase font-mono block">Store Name</span>
                          <h4 className={`text-sm font-bold ${isLight ? 'text-slate-800' : 'text-white'}`}>{scanResult.merchant}</h4>
                        </div>
                        <span className="text-xs text-emerald-500 font-bold font-mono">-{scanResult.totalCo2Kg} kg CO₂</span>
                      </div>

                      <div className="space-y-2 max-h-[160px] overflow-y-auto">
                        {scanResult.items?.map((item: any, i: number) => (
                          <div key={i} className="flex justify-between text-xs items-center">
                            <span className="text-slate-650">{item.name} (x{item.quantity})</span>
                            <span className="font-mono text-slate-400 font-bold">{item.co2WeightKg} kg CO₂</span>
                          </div>
                        ))}
                      </div>

                      {scanResult.savingsRecommendation && (
                        <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs text-emerald-500 leading-relaxed italic">
                          💡 {scanResult.savingsRecommendation}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* PDF generation widget */}
                <div className={`lg:col-span-5 p-6 sm:p-8 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                  <div className="space-y-1.5 border-b pb-4 border-slate-200/50">
                    <h3 className={`text-base font-bold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Eco Reports Studio</h3>
                    <p className="text-xs text-slate-400 font-light">Render clean carbon print details for files</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs text-slate-400 font-bold uppercase block font-mono">Select period range</span>
                      <div className="grid grid-cols-3 gap-2">
                        {['weekly', 'monthly', 'annual'].map((p: any) => (
                          <button
                            key={p}
                            onClick={() => setReportPeriod(p)}
                            className={`py-2 px-1 rounded-lg text-xs font-bold capitalize cursor-pointer border ${
                              reportPeriod === p 
                                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500' 
                                : isLight ? 'bg-slate-50 text-slate-600 border-slate-200' : 'bg-slate-950 text-slate-400 border-white/5'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={() => setShowReportModal(true)}
                      className={`w-full py-4 rounded-xl border font-bold text-xs uppercase transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                        isLight 
                          ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 shadow-sm' 
                          : 'bg-slate-950 hover:bg-slate-900 border-white/10 hover:border-emerald-500/20 text-slate-200'
                      }`}
                    >
                      <Download className="w-4 h-4 text-emerald-500" />
                      <span>Render Eco PDF Report</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* PDF REPORT PRESENTATION SCREEN MODAL */}
              {showReportModal && (
                <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-6 text-slate-900">
                  <div className="bg-white rounded-3xl max-w-2xl w-full p-8 space-y-8 relative max-h-[85vh] overflow-y-auto">
                    <button 
                      onClick={() => setShowReportModal(false)}
                      className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">ECOSPHERE ENERGY REPORT SUMMARY</span>
                        <h2 className="text-2xl font-black text-slate-900">Personal Footprint Audit Ledger</h2>
                      </div>
                      <span className="text-xs uppercase bg-emerald-100 text-emerald-800 font-bold py-1 px-3 rounded-full">Eco Certified</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Estimated Saving</span>
                        <span className="text-xl font-black text-slate-900">-{computedCo2Saved} kg</span>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Score Tally</span>
                        <span className="text-xl font-black text-emerald-600">{userScore} / 100</span>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Rank standard</span>
                        <span className="text-xs font-bold text-slate-900 uppercase">Excellent</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed font-light">
                      This certificate validates that the user's localized greenhouse gas parameters were properly evaluated, cataloged, and mitigated across home energy, solar configurations, dietary segments, and private vehicles, matching default global guidelines.
                    </p>

                    <button 
                      onClick={() => {
                        window.print();
                        setShowReportModal(false);
                      }}
                      className="w-full py-4 text-center bg-slate-900 hover:bg-slate-850 text-white rounded-xl font-bold text-xs uppercase"
                    >
                      Confirm and Print / Save PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: ECO GOALS PANEL */}
          {activeTab === 'community' && (
            <div className="space-y-8">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Eco Goals & Global Challenges</h1>
                <p className="text-slate-400 text-sm font-light">Join fun challenges, earn green points, and check your rank on the leaderboard.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Challenges listing */}
                <div className={`lg:col-span-7 p-6 sm:p-8 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  <h3 className={`text-base font-extrabold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Active Challenges</h3>
                  
                  <div className="space-y-4">
                    {challenges.map(c => (
                      <div key={c.id} className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-white/5'}`}>
                        <div className="space-y-1.5 max-w-[70%]">
                          <h4 className={`text-xs font-extrabold uppercase ${isLight ? 'text-slate-900' : 'text-emerald-400'}`}>{c.title}</h4>
                          <p className="text-xs text-slate-400 leading-relaxed font-light">{c.description}</p>
                          <span className={`inline-block text-[10px] font-semibold py-0.5 px-2 rounded mt-1 ${isLight ? 'bg-slate-200 text-slate-600' : 'bg-slate-900 text-slate-400'}`}>{c.period} task</span>
                        </div>

                        {c.claimed ? (
                          <span className="text-xs font-bold text-slate-450 uppercase flex items-center space-x-1">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>Claimed</span>
                          </span>
                        ) : c.completed ? (
                          <button 
                            onClick={() => handleClaimGP(c.id, c.gpAward, c.xpAward)}
                            className="py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase cursor-pointer transition-all"
                          >
                            Claim {c.gpAward} GP
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-emerald-500/70 font-mono">Active</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top savers Leaderboard */}
                <div className={`lg:col-span-5 p-6 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  <div className="space-y-1">
                    <h3 className={`text-base font-extrabold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Top savers Leaderboard</h3>
                    <p className="text-xs text-slate-400">See how other members are reducing their footprint</p>
                  </div>

                  <div className={`space-y-3 pt-4 border-t text-xs ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
                    
                    {/* User Spot in list */}
                    <div className="flex justify-between items-center bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/10">
                      <span className="font-bold text-emerald-600">#4. You (@{currentUser?.username || 'user'})</span>
                      <span className="font-mono text-emerald-600 font-bold">-{computedCo2Saved} kg Saved</span>
                    </div>

                    {/* Pre-filled global leaders */}
                    <div className="divide-y divide-slate-100 space-y-3.5">
                      <div className="flex justify-between items-center pt-3 text-slate-600">
                        <span className="font-semibold text-slate-700">#1. Meera Patel (Co-Worker)</span>
                        <span className="font-mono text-slate-400 font-bold">520.4 kg Saved</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 text-slate-600">
                        <span className="font-semibold text-slate-700">#2. Sven Lindqvist (Sweden)</span>
                        <span className="font-mono text-slate-400 font-bold">290.1 kg Saved</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 text-slate-600">
                        <span className="font-semibold text-slate-700">#3. Lucas DuPont (France)</span>
                        <span className="font-mono text-slate-400 font-bold">180.2 kg Saved</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 7: APP PREFERENCES PANEL */}
          {activeTab === 'admin' && (
            <div className="space-y-8">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>App Preferences</h1>
                <p className="text-slate-400 text-sm">Add custom goals, manage indicators layout options, and review global statistics settings.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Challenge custom designer */}
                <form onSubmit={handleCreateChallenge} className={`lg:col-span-6 p-6 sm:p-8 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  <div className="space-y-1">
                    <h3 className={`text-base font-bold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Create Personalized Challenge</h3>
                    <p className="text-xs text-slate-400">Add a custom daily action for the calendar goals dashboard.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Challenge Name</label>
                      <input 
                        type="text" 
                        value={newChallengeTitle}
                        onChange={(e) => setNewChallengeTitle(e.target.value)}
                        placeholder="e.g. Turn off router when heading outside..."
                        className={`w-full p-4 rounded-xl border focus:border-emerald-500 focus:outline-none focus:ring-0 text-sm ${
                          isLight 
                            ? 'bg-slate-50 border-slate-200 text-slate-900' 
                            : 'bg-slate-950 border-white/10 text-slate-200'
                        }`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Points Award (GP)</label>
                      <input 
                        type="number" 
                        value={newChallengeGp}
                        onChange={(e) => setNewChallengeGp(Number(e.target.value))}
                        className={`w-full p-4 rounded-xl border focus:border-emerald-500 focus:outline-none focus:ring-0 text-sm ${
                          isLight 
                            ? 'bg-slate-50 border-slate-200 text-slate-900' 
                            : 'bg-slate-950 border-white/10 text-slate-200'
                        }`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors text-xs uppercase"
                  >
                    Deploy Challenge Live
                  </button>
                </form>

                {/* Directory index lists */}
                <div className={`lg:col-span-6 p-6 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/60 border-white/5'}`}>
                  <div className="space-y-1">
                    <h3 className={`text-base font-bold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Savers Directory</h3>
                    <p className="text-xs text-slate-400 font-light">Simulated players saved in memory database</p>
                  </div>

                  <div className="space-y-3 max-h-[300px] overflow-y-auto">
                    {adminUsers.map((usr, i) => (
                      <div key={i} className={`p-3.5 rounded-xl border flex justify-between text-xs items-center ${isLight ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-slate-900/40 border-white/5 text-slate-300'}`}>
                        <div>
                          <span className={`font-semibold block ${isLight ? 'text-slate-800' : 'text-slate-100'}`}>{usr.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{usr.email}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-emerald-500 font-bold block">{usr.score} Score</span>
                          <span className="text-[10px] text-slate-400 font-medium">Saves: {usr.saves}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 8: PROFILE / BADGES CABINET DISPLAY PANEL */}
          {activeTab === 'profile' && (
            <div className="space-y-8 max-w-5xl">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-black ${isLight ? 'text-slate-900' : 'text-white'}`}>Unlocked Badges Cabinet</h1>
                <p className="text-slate-400 text-sm font-light">Manage your trophy badges cabinet and view active account attributes.</p>
              </div>

              {/* Attributes cards */}
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/60 border-white/5'}`}>
                <div className="flex justify-between items-center border-b pb-4 border-slate-200/50">
                  <h3 className={`text-base font-bold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>My Green Setup attributes</h3>
                  <button onClick={() => setSession('onboarding')} className="text-xs text-emerald-500 font-bold hover:underline cursor-pointer">Re-calibrate profile →</button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs text-slate-650">
                  <div>
                    <span className="text-slate-400 uppercase tracking-wider text-[9px] block">Age Group</span>
                    <span className={`text-sm font-bold block mt-1.5 ${isLight ? 'text-slate-800' : 'text-white'}`}>{profile?.age || '25-34'} years</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-wider text-[9px] block">Global Coordinates</span>
                    <span className={`text-sm font-bold block mt-1.5 ${isLight ? 'text-slate-800' : 'text-white'}`}>{profile?.country || 'India (Medium Grid)'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-wider text-[9px] block">Household size</span>
                    <span className={`text-sm font-bold block mt-1.5 ${isLight ? 'text-slate-800' : 'text-white'}`}>{profile?.householdSize || 3} persons</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-wider text-[9px] block">Primary private car</span>
                    <span className={`text-sm font-bold block mt-1.5 ${isLight ? 'text-slate-800' : 'text-white'} capitalize`}>{profile?.vehicle ? profile.vehicle.replace('_', ' ') : 'petrol compact'}</span>
                  </div>
                </div>
              </div>

              {/* Cabinet grid */}
              <div className="space-y-4 pt-4">
                <h3 className={`text-base font-bold uppercase tracking-wider ${isLight ? 'text-slate-900' : 'text-white'}`}>Trophies & Badges Cabinet</h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                  {badges.map(b => (
                    <div 
                      key={b.id} 
                      className={`p-5 rounded-2xl text-center border flex flex-col items-center justify-between space-y-4 transition-all hover:-translate-y-1 ${
                        b.unlocked 
                          ? isLight ? 'bg-white border-emerald-500/20 shadow-md shadow-emerald-500/5' : 'bg-gradient-to-tr from-slate-900 to-slate-950 border-emerald-500/20' 
                          : 'bg-slate-950/45 border-slate-200/50 opacity-45'
                      }`}
                    >
                      <span className="text-4xl text-center block mt-1">{b.icon}</span>
                      <div>
                        <h4 className={`text-xs font-extrabold ${isLight ? 'text-slate-800' : 'text-white'}`}>{b.title}</h4>
                        <p className="text-[10px] text-slate-400 mt-1.5 max-w-[120px] mx-auto leading-tight font-light">{b.description}</p>
                      </div>

                      <span className={`text-[9px] font-bold uppercase py-1 px-3 rounded-full mt-2 block ${b.unlocked ? 'bg-emerald-500/15 text-emerald-500' : 'bg-slate-200 text-slate-400'}`}>
                        {b.unlocked ? `Unlocked ${b.unlockedAt || 'Today'}` : 'Locked'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
