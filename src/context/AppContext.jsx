import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

const ACTIONS = [
  { id: 1, name: 'Walk or Cycle', category: 'Transport', points: 15, co2: 2.6, icon: '🚶' },
  { id: 2, name: 'Public Transport', category: 'Transport', points: 10, co2: 1.8, icon: '🚌' },
  { id: 3, name: 'Save Electricity', category: 'Energy', points: 10, co2: 1.5, icon: '💡' },
  { id: 4, name: 'Reduce Plastic', category: 'Waste', points: 12, co2: 0.5, icon: '♻️' },
  { id: 5, name: 'Recycle Waste', category: 'Waste', points: 8, co2: 0.8, icon: '🗑️' },
  { id: 6, name: 'Reusable Bag', category: 'Waste', points: 5, co2: 0.3, icon: '🛍️' },
  { id: 7, name: 'Save Water', category: 'Water', points: 8, co2: 0.4, icon: '💧' },
  { id: 8, name: 'Plant a Tree', category: 'Lifestyle', points: 50, co2: 22, icon: '🌳' },
  { id: 9, name: 'Meatless Meal', category: 'Lifestyle', points: 12, co2: 2.5, icon: '🥗' },
  { id: 10, name: 'Compost Waste', category: 'Waste', points: 10, co2: 0.7, icon: '🌱' },
  { id: 11, name: 'Cold Water Wash', category: 'Energy', points: 6, co2: 0.9, icon: '🧺' },
  { id: 12, name: 'Carpool', category: 'Transport', points: 12, co2: 2.0, icon: '🚗' },
];

const BADGES = [
  { id: 'first_step', name: 'First Step', desc: 'Log your first eco action', icon: '👣', condition: (u) => u.actionsLogged >= 1 },
  { id: 'week_warrior', name: 'Week Warrior', desc: '7 day streak', icon: '🔥', condition: (u) => u.streak >= 7 },
  { id: 'monthly_master', name: 'Monthly Master', desc: '30 day streak', icon: '⚡', condition: (u) => u.streak >= 30 },
  { id: 'recycling_champ', name: 'Recycling Champion', desc: 'Recycle 5 times', icon: '♻️', condition: (u) => u.recycleCount >= 5 },
  { id: 'transport_saver', name: 'Transport Saver', desc: 'Log 5 transport actions', icon: '🚲', condition: (u) => u.transportCount >= 5 },
  { id: 'energy_saver', name: 'Energy Saver', desc: 'Save energy 3 times', icon: '💡', condition: (u) => u.energyCount >= 3 },
  { id: 'tree_hugger', name: 'Tree Hugger', desc: 'Plant 2 trees', icon: '🌳', condition: (u) => u.treesPlanted >= 2 },
  { id: 'points_500', name: '500 Points Club', desc: 'Earn 500 eco points', icon: '🏆', condition: (u) => u.points >= 500 },
];

const LEVELS = [
  { name: 'Eco Starter', icon: '🌱', min: 0, max: 200 },
  { name: 'Green Explorer', icon: '🌿', min: 200, max: 500 },
  { name: 'Climate Protector', icon: '🌍', min: 500, max: 1000 },
  { name: 'Earth Guardian', icon: '🌏', min: 1000, max: 2000 },
  { name: 'Climate Hero', icon: '🦸', min: 2000, max: Infinity },
];

const LEADERBOARD = [
  { name: 'EcoWarrior42', level: 'Climate Hero', points: 3200, co2: 85.2 },
  { name: 'GreenQueen', level: 'Earth Guardian', points: 2850, co2: 72.1 },
  { name: 'PlanetSaver', level: 'Earth Guardian', points: 2400, co2: 65.8 },
  { name: 'TreeHugger99', level: 'Earth Guardian', points: 1950, co2: 52.3 },
  { name: 'RecycleKing', level: 'Climate Protector', points: 1600, co2: 43.7 },
  { name: 'SolarSam', level: 'Climate Protector', points: 1200, co2: 35.2 },
  { name: 'WaterWise', level: 'Green Explorer', points: 980, co2: 28.1 },
  { name: 'BikeRider', level: 'Green Explorer', points: 750, co2: 22.4 },
  { name: 'CompostCrew', level: 'Green Explorer', points: 520, co2: 15.8 },
  { name: 'EcoNewbie', level: 'Eco Starter', points: 280, co2: 8.3 },
];

const TIPS = [
  { text: 'Unplug electronics when not in use – they still consume power in standby mode.', category: 'Energy' },
  { text: 'Take shorter showers to save both water and the energy used to heat it.', category: 'Water' },
  { text: 'Use a reusable water bottle instead of buying plastic ones.', category: 'Waste' },
  { text: 'Walk or cycle for trips under 2 miles – it\'s free exercise too!', category: 'Transport' },
  { text: 'Buy local produce to reduce carbon emissions from transportation.', category: 'Lifestyle' },
  { text: 'Switch to LED bulbs – they use 75% less energy than incandescent.', category: 'Energy' },
  { text: 'Start composting kitchen scraps to reduce methane from landfills.', category: 'Waste' },
  { text: 'Fix leaky faucets – a single drip can waste 3,000 gallons a year.', category: 'Water' },
  { text: 'Use public transport at least once a week to cut your carbon footprint.', category: 'Transport' },
  { text: 'Try Meatless Mondays – livestock produces 14.5% of global emissions.', category: 'Lifestyle' },
  { text: 'Hang dry your clothes instead of using a dryer to save energy.', category: 'Energy' },
  { text: 'Carry reusable bags when shopping to reduce single-use plastic.', category: 'Waste' },
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [activityLog, setActivityLog] = useState([]);

  const signup = (name, email, password) => {
    const newUser = {
      name, email, password,
      points: 20,
      co2Saved: 2,
      streak: 0,
      actionsLogged: 0,
      recycleCount: 0,
      transportCount: 0,
      energyCount: 0,
      treesPlanted: 0,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      weeklyData: [0, 0, 0, 0, 0, 0, 0],
    };
    setUser(newUser);
    return true;
  };

  const login = (email, password) => {
    if (email && password) {
      setUser({
        name: 'Green Explorer',
        email,
        points: 20,
        co2Saved: 2,
        streak: 0,
        actionsLogged: 0,
        recycleCount: 0,
        transportCount: 0,
        energyCount: 0,
        treesPlanted: 0,
        joinedDate: 'March 13, 2026',
        weeklyData: [0, 0, 0, 0, 0, 0, 0],
      });
      return true;
    }
    return false;
  };

  const logout = () => { setUser(null); setActivityLog([]); };

  const logAction = (action) => {
    if (!user) return;
    const entry = { ...action, timestamp: new Date() };
    setActivityLog(prev => [entry, ...prev]);
    setUser(prev => {
      const updated = {
        ...prev,
        points: prev.points + action.points,
        co2Saved: +(prev.co2Saved + action.co2).toFixed(1),
        actionsLogged: prev.actionsLogged + 1,
        streak: prev.streak + (prev.lastLogDate !== new Date().toDateString() ? 1 : 0),
        lastLogDate: new Date().toDateString(),
        recycleCount: prev.recycleCount + (action.category === 'Waste' ? 1 : 0),
        transportCount: prev.transportCount + (action.category === 'Transport' ? 1 : 0),
        energyCount: prev.energyCount + (action.category === 'Energy' ? 1 : 0),
        treesPlanted: prev.treesPlanted + (action.id === 8 ? 1 : 0),
        weeklyData: prev.weeklyData.map((v, i) => i === 6 ? v + action.points : v),
      };
      return updated;
    });
  };

  const getLevel = (points) => {
    return LEVELS.find(l => points >= l.min && points < l.max) || LEVELS[0];
  };

  const getEarnedBadges = () => {
    if (!user) return [];
    return BADGES.filter(b => b.condition(user));
  };

  const getLeaderboard = () => {
    if (!user) return LEADERBOARD;
    const userEntry = { name: user.name, level: getLevel(user.points).name, points: user.points, co2: user.co2Saved, isYou: true };
    const sorted = [...LEADERBOARD, userEntry].sort((a, b) => b.points - a.points);
    return sorted;
  };

  return (
    <AppContext.Provider value={{
      user, login, signup, logout, logAction, activityLog,
      ACTIONS, BADGES, TIPS, getLevel, getEarnedBadges, getLeaderboard, LEVELS
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
