import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Track.css';

const CATS = ['All', 'Transport', 'Energy', 'Waste', 'Water', 'Lifestyle'];

export default function Track() {
  const { ACTIONS, logAction, activityLog } = useApp();
  const [cat, setCat] = useState('All');
  const [logged, setLogged] = useState(null);

  const filtered = cat === 'All' ? ACTIONS : ACTIONS.filter(a => a.category === cat);

  const handleLog = (action) => {
    logAction(action);
    setLogged(action.id);
    setTimeout(() => setLogged(null), 2000);
  };

  const todayLog = activityLog.filter(a => {
    const d = new Date(a.timestamp);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  });

  return (
    <div className="page">
      <h1 className="page-title">Log Eco Action</h1>
      <p className="page-sub">Choose an action you did today</p>

      <div className="filter-chips">
        {CATS.map(c => (
          <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div className="actions-grid">
        {filtered.map(action => (
          <button
            key={action.id}
            className={`action-card ${logged === action.id ? 'just-logged' : ''}`}
            onClick={() => handleLog(action)}
          >
            <div className="action-icon">{action.icon}</div>
            <div className="action-info">
              <div className="action-name">{action.name}</div>
              <div className="action-cat">{action.category}</div>
              <div className="action-badges">
                <span className="badge-chip green">+{action.points} pts</span>
                <span className="badge-chip blue">-{action.co2} kg CO₂</span>
              </div>
            </div>
            {logged === action.id && <div className="logged-check">✓ Logged!</div>}
          </button>
        ))}
      </div>

      <div className="today-log">
        <h2>Today's Log</h2>
        {todayLog.length === 0
          ? <p className="empty-state">No actions logged today. Tap an action above!</p>
          : <div className="log-list">
              {todayLog.map((a, i) => (
                <div key={i} className="log-item">
                  <span className="log-icon">{a.icon}</span>
                  <div>
                    <div className="log-name">{a.name}</div>
                    <div className="log-time">{new Date(a.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</div>
                  </div>
                  <div className="log-pts">+{a.points} pts</div>
                </div>
              ))}
            </div>
        }
      </div>
    </div>
  );
}
