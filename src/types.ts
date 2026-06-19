export interface UserProfile {
  age: string;
  country: string;
  occupation: string;
  householdSize: number;
  vehicle: string;
  transportHabits: string;
  foodHabits: string;
  energyHabits: string;
  goals: string;
}

export interface CarbonEntry {
  id: string;
  timestamp: string;
  category: 'Transport' | 'Food' | 'Energy' | 'Water' | 'Shopping' | 'Waste';
  subCategory: string;
  value: number; // raw value input
  co2e: number;  // calculated CO2 equivalent in kilograms
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  gpAward: number;
  xpAward: number;
  completed: boolean;
  claimed: boolean;
  period: 'daily' | 'weekly' | 'monthly';
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export const CARBON_FACTORS = {
  Transport: {
    car: 0.20,      // kg CO2 per km
    bike: -0.15,    // offsets grid car transit
    bus: 0.05,      // per pass-km
    train: 0.03,    // per pass-km
    metro: 0.04,    // per pass-km
    flight: 0.12,   // per pass-km
    walking: -0.10, // positive replacement offset
    cycling: -0.15,
  },
  Food: {
    vegetarian: 0.8, // kg CO2 per meal
    vegan: 0.5,
    chicken: 1.8,
    fish: 1.5,
    meat: 6.0,       // red meat high footprint
    dairy: 1.1,      // portion
  },
  Energy: {
    electricity: 0.45, // per kWh
    solar: 0.02,       // low footprint
    appliances: 1.2,   // per hr usage
    ac: 1.6,           // high energy AC active
    lighting: 0.015,   // standard energy bulb hr
  },
  Water: {
    dailyUsage: 0.005, // per liter water pump/heat energy
    conserving: -0.12,  // savings per conservation habit index
  },
  Shopping: {
    clothing: 15.0,     // kg CO2 per garment
    electronics: 110.0, // laptops, phones high energy items
    household: 8.5,     // household purchases average
    onlineOrder: 1.8,   // shipping packaging, transport
  },
  Waste: {
    plastic: 1.4,       // kg CO2 per kg trash
    recycling: -0.5,    // offset credit
    composting: -0.4,   // offset credit
    general: 1.1,       // average general waste
  }
};
