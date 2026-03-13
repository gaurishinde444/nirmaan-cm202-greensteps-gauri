import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export default function Dashboard() {
  const { user, getLevel, getEarnedBadges, BADGES } = useApp();
  if (!user) return null;

  const level = getLevel(user.points);
  const nextLevel = ['Eco Starter', 'Green Explorer', 'Climate Protector', 'Earth Guardian', 'Climate Hero'];
  const levelIdx = nextLevel.indexOf(level.name);
  const levels = [
    { name: 'Eco Starter', icon: '🌱', min: 0, max: 200 },
    { name: 'Green Explorer', icon: '🌿', min: 200, max: 500 },
    { name: 'Climate Protector', icon: '🌍', min: 500, max: 1000 },
    { name: 'Earth Guardian', icon: '🌏', min: 1000, max: 2000 },
    { name: 'Climate Hero', icon: '🦸', min: 2000, max: 2200 },
  ];
  const curLevel = levels[levelIdx] || levels[0];
  const progressPct = Math.min(100, ((user.points - curLevel.min) / (curLevel.max - curLevel.min)) * 100);
  const ptsToNext = Math.max(0, curLevel.max - user.points);
  const earnedBadges = getEarnedBadges();
  const weekData = DAYS.map((d, i) => ({ day: d, pts: user.weeklyData[i] || 0 }));

  return (
    <div className="dashboard page">
      <div className="dash-header">
        <div>
          <h1>Welcome back, {user.name}! 👋</h1>
          <p className="dash-sub">{level.icon} {level.name} · Keep up the great work!</p>
        </div>
        <Link to="/track" className="btn-primary">+ Log Action</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card green-tint">
          <div className="stat-icon">⚡</div>
          <div className="stat-label">Eco Points</div>
          <div className="stat-value">{user.points}</div>
        </div>
        <div className="stat-card orange-tint">
          <div className="stat-icon">🔥</div>
          <div className="stat-label">Current Streak</div>
          <div className="stat-value" style={{color: user.streak === 0 ? '#ef4444' : '#16a34a'}}>{user.streak} days</div>
        </div>
        <div className="stat-card blue-tint">
          <div className="stat-icon">🌊</div>
          <div className="stat-label">CO₂ Saved</div>
          <div className="stat-value">{user.co2Saved} kg</div>
        </div>
        <div className="stat-card lime-tint">
          <div className="stat-icon">🍃</div>
          <div className="stat-label">Actions Logged</div>
          <div className="stat-value">{user.actionsLogged}</div>
        </div>
      </div>

      <div className="dash-main">
        <div className="dash-left">
          <div className="card level-card">
            <div className="level-header">
              <div>
                <div className="level-label">Current Level</div>
                <div className="level-name">{level.icon} {level.name}</div>
              </div>
              {ptsToNext > 0 && <div className="pts-to-next">{ptsToNext} pts to Level {levelIdx + 2}</div>}
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{width: `${progressPct}%`}} />
            </div>
            <div className="level-icons">
              {levels.map((l, i) => (
                <span key={i} className={`level-dot ${i <= levelIdx ? 'active' : ''}`} title={l.name}>{l.icon}</span>
              ))}
            </div>
          </div>

          <div className="card weekly-card">
            <h3>Weekly Activity</h3>
            <p className="card-sub">Eco points earned this week</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weekData} margin={{top:10, right:0, left:-20, bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{fontSize:12, fill:'#94a3b8'}} axisLine={false} tickLine={false} />
                <YAxis tick={{fontSize:12, fill:'#94a3b8'}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{borderRadius:8, border:'none', boxShadow:'0 4px 16px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="pts" fill="#22c55e" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card global-card">
            <div className="global-header">🌍 Global Impact</div>
            <p className="global-sub">Combined efforts of all GreenSteps users</p>
            <div className="global-num">12,452 kg</div>
            <div className="global-label">CO₂ prevented from entering the atmosphere</div>
            <div className="global-mini">
              <div><strong>566</strong> Trees equivalent</div>
              <div><strong>2707</strong> Car trips saved</div>
            </div>
          </div>
        </div>

        <div className="dash-right">
          <div className="card badges-card">
            <h3>Badges</h3>
            <p className="card-sub">Your achievements</p>
            <div className="badges-mini-grid">
              {BADGES.map(b => {
                const earned = earnedBadges.find(e => e.id === b.id);
                return (
                  <div key={b.id} className={`badge-mini ${earned ? 'earned' : 'locked'}`} title={b.desc}>
                    <div className="badge-icon">{b.icon}</div>
                    <div className="badge-name">{b.name}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card activity-card">
            <div className="activity-header">
              <h3>Recent Activity</h3>
              <Link to="/track" className="link-green">+ Log Action</Link>
            </div>
            {user.actionsLogged === 0
              ? <p className="empty-state">No activities yet. Start logging!</p>
              : null
            }
          </div>
        </div>
      </div>
    </div>
  );
}
