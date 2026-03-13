import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import './Games.css';

// ── Waste Sorter Game ──
function WasteSorter({ onClose, onScore }) {
  const items = [
    { name: 'Banana Peel', correct: 'compost', emoji: '🍌' },
    { name: 'Plastic Bottle', correct: 'recycle', emoji: '🍶' },
    { name: 'Newspaper', correct: 'recycle', emoji: '📰' },
    { name: 'Food Scraps', correct: 'compost', emoji: '🥕' },
    { name: 'Broken Glass', correct: 'trash', emoji: '🪟' },
    { name: 'Aluminium Can', correct: 'recycle', emoji: '🥫' },
    { name: 'Coffee Grounds', correct: 'compost', emoji: '☕' },
    { name: 'Styrofoam', correct: 'trash', emoji: '📦' },
    { name: 'Cardboard Box', correct: 'recycle', emoji: '📬' },
    { name: 'Candy Wrapper', correct: 'trash', emoji: '🍬' },
  ];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setTimeLeft(p => { if (p <= 1) { setDone(true); return 0; } return p - 1; }), 1000);
    return () => clearInterval(t);
  }, [done]);

  const handle = (bin) => {
    const correct = items[idx].correct === bin;
    setFeedback(correct ? '✅ Correct!' : `❌ It goes in ${items[idx].correct}!`);
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      setFeedback(null);
      if (idx + 1 >= items.length) setDone(true);
      else setIdx(i => i + 1);
    }, 900);
  };

  if (done) return (
    <div className="game-result">
      <div className="result-emoji">🗑️</div>
      <h2>Waste Sorter Complete!</h2>
      <div className="result-score">{score}/{items.length} correct</div>
      <button className="btn-primary" onClick={() => onScore(score * 2)}>Claim +{score * 2} pts</button>
    </div>
  );

  return (
    <div className="game-play">
      <div className="game-hud">
        <span>⏱ {timeLeft}s</span>
        <span>Score: {score}/{items.length}</span>
        <span>{idx + 1}/{items.length}</span>
      </div>
      <div className="sorter-item">
        <div className="sorter-emoji">{items[idx].emoji}</div>
        <div className="sorter-name">{items[idx].name}</div>
        {feedback && <div className="sorter-feedback">{feedback}</div>}
      </div>
      <div className="sorter-bins">
        {['recycle', 'compost', 'trash'].map(bin => (
          <button key={bin} className={`bin-btn bin-${bin}`} onClick={() => handle(bin)}>
            {bin === 'recycle' ? '♻️' : bin === 'compost' ? '🌱' : '🗑️'}
            <span>{bin.charAt(0).toUpperCase() + bin.slice(1)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Ocean Cleanup Game ──
function OceanCleanup({ onClose, onScore }) {
  const [trash, setTrash] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i, x: Math.random() * 80 + 5, y: Math.random() * 70 + 10,
      emoji: ['🛢️','🍶','🥤','👟','🧴','🎈'][Math.floor(Math.random() * 6)],
      picked: false
    }))
  );
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setTimeLeft(p => { if (p <= 1) { setDone(true); return 0; } return p - 1; }), 1000);
    return () => clearInterval(t);
  }, [done]);

  const pick = (id) => {
    setTrash(prev => prev.map(t => t.id === id ? { ...t, picked: true } : t));
    setScore(s => {
      const ns = s + 1;
      if (ns >= 12) setDone(true);
      return ns;
    });
  };

  if (done) return (
    <div className="game-result">
      <div className="result-emoji">🌊</div>
      <h2>Ocean Cleanup Complete!</h2>
      <div className="result-score">{score}/12 items removed</div>
      <button className="btn-primary" onClick={() => onScore(score * 2)}>Claim +{score * 2} pts</button>
    </div>
  );

  return (
    <div className="game-play">
      <div className="game-hud"><span>⏱ {timeLeft}s</span><span>Cleaned: {score}/12</span></div>
      <div className="ocean-field">
        {trash.map(t => !t.picked && (
          <button key={t.id} className="ocean-item" style={{ left: `${t.x}%`, top: `${t.y}%` }} onClick={() => pick(t.id)}>
            {t.emoji}
          </button>
        ))}
        <div className="ocean-bg-text">Click trash to remove it! 🐠</div>
      </div>
    </div>
  );
}

// ── Energy Saver Game ──
function EnergySaver({ onClose, onScore }) {
  const appliances = [
    { name: 'Old TV', emoji: '📺', on: true, watt: 150 },
    { name: 'Lights', emoji: '💡', on: true, watt: 60 },
    { name: 'Heater', emoji: '🌡️', on: true, watt: 2000 },
    { name: 'Laptop', emoji: '💻', on: false, watt: 45 },
    { name: 'Fridge', emoji: '🧊', on: false, watt: 150 },
    { name: 'Washer', emoji: '🌀', on: true, watt: 500 },
    { name: 'AC Unit', emoji: '❄️', on: true, watt: 1500 },
    { name: 'Phone Charger', emoji: '🔌', on: true, watt: 10 },
  ];
  const [states, setStates] = useState(appliances.map(a => a.on));
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const toggle = (i) => {
    if (submitted) return;
    setStates(prev => prev.map((s, idx) => idx === i ? !s : s));
  };

  const submit = () => {
    // Score: turn off high-watt devices that were on
    let s = 0;
    appliances.forEach((a, i) => {
      if (a.on && !states[i] && a.watt >= 60) s += 1; // turned off wasteful device
    });
    setScore(s);
    setSubmitted(true);
  };

  const totalWatts = appliances.reduce((sum, a, i) => sum + (states[i] ? a.watt : 0), 0);

  if (submitted) return (
    <div className="game-result">
      <div className="result-emoji">💡</div>
      <h2>Energy Saver Complete!</h2>
      <div className="result-score">{totalWatts}W in use · Saved {score} devices</div>
      <button className="btn-primary" onClick={() => onScore(score * 3)}>Claim +{score * 3} pts</button>
    </div>
  );

  return (
    <div className="game-play">
      <p className="game-instruction">Turn off unnecessary appliances to save energy! Current usage: <strong>{totalWatts}W</strong></p>
      <div className="appliance-grid">
        {appliances.map((a, i) => (
          <button key={i} className={`appliance-btn ${states[i] ? 'on' : 'off'}`} onClick={() => toggle(i)}>
            <span className="app-emoji">{a.emoji}</span>
            <span className="app-name">{a.name}</span>
            <span className="app-watt">{a.watt}W</span>
            <span className="app-state">{states[i] ? '🟢 ON' : '⚫ OFF'}</span>
          </button>
        ))}
      </div>
      <button className="btn-primary submit-game" onClick={submit}>Submit</button>
    </div>
  );
}

// ── Eco City Builder ──
function EcoCity({ onClose, onScore }) {
  const buildings = [
    { name: 'Solar Farm', emoji: '☀️', eco: true, cost: 100, co2: -50 },
    { name: 'Coal Plant', emoji: '🏭', eco: false, cost: 50, co2: +200 },
    { name: 'Wind Turbine', emoji: '🌬️', eco: true, cost: 80, co2: -40 },
    { name: 'Tree Park', emoji: '🌳', eco: true, cost: 30, co2: -20 },
    { name: 'Highway', emoji: '🛣️', eco: false, cost: 60, co2: +100 },
    { name: 'Cycle Path', emoji: '🚲', eco: true, cost: 20, co2: -10 },
  ];
  const [budget, setBudget] = useState(300);
  const [co2, setCo2] = useState(0);
  const [built, setBuilt] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const build = (b) => {
    if (budget < b.cost || submitted) return;
    setBudget(p => p - b.cost);
    setCo2(p => p + b.co2);
    setBuilt(p => [...p, b.name]);
  };

  const score = Math.max(0, built.filter(n => buildings.find(b => b.name === n && b.eco)).length);

  if (submitted) return (
    <div className="game-result">
      <div className="result-emoji">🏙️</div>
      <h2>Eco City Built!</h2>
      <div className="result-score">CO₂ balance: {co2} · {score} green buildings</div>
      <button className="btn-primary" onClick={() => onScore(Math.max(0, score * 5))}>Claim +{Math.max(0, score * 5)} pts</button>
    </div>
  );

  return (
    <div className="game-play">
      <div className="game-hud"><span>💰 Budget: ${budget}</span><span>🌍 CO₂: {co2}</span></div>
      <p className="game-instruction">Build eco-friendly city structures to reduce CO₂!</p>
      <div className="city-grid">
        {buildings.map((b, i) => (
          <button key={i} className={`city-btn ${b.eco ? 'eco' : 'bad'} ${budget < b.cost ? 'disabled' : ''}`}
            onClick={() => build(b)} disabled={budget < b.cost}>
            <span className="city-emoji">{b.emoji}</span>
            <span className="city-name">{b.name}</span>
            <span className="city-cost">${b.cost}</span>
            <span className={`city-co2 ${b.co2 < 0 ? 'neg' : 'pos'}`}>{b.co2 > 0 ? '+' : ''}{b.co2} CO₂</span>
          </button>
        ))}
      </div>
      <div className="built-list">Built: {built.length > 0 ? built.join(', ') : 'Nothing yet'}</div>
      <button className="btn-primary submit-game" onClick={() => setSubmitted(true)}>Finish City</button>
    </div>
  );
}

// ── Main Games Page ──
const GAMES = [
  { id: 'waste', name: 'Waste Sorter', desc: 'Sort waste into the correct bins before time runs out!', emoji: '🗑️', pts: 20, color: '#22c55e', Component: WasteSorter },
  { id: 'city', name: 'Eco City Builder', desc: 'Build a sustainable city with green energy and eco buildings.', emoji: '🏙️', pts: 30, color: '#3b82f6', Component: EcoCity },
  { id: 'ocean', name: 'Ocean Cleanup', desc: 'Click to remove ocean debris and save marine life!', emoji: '🌊', pts: 25, color: '#06b6d4', Component: OceanCleanup },
  { id: 'energy', name: 'Energy Saver', desc: 'Find and switch off energy-wasting appliances in the house.', emoji: '💡', pts: 15, color: '#f59e0b', Component: EnergySaver },
];

export default function Games() {
  const { user, getLevel, logAction } = useApp();
  const [activeGame, setActiveGame] = useState(null);

  const handleScore = (pts) => {
    if (pts > 0) logAction({ id: 99, name: `Game: ${activeGame.name}`, category: 'Lifestyle', points: pts, co2: 0, icon: activeGame.emoji });
    setActiveGame(null);
  };

  const level = user ? getLevel(user.points) : null;

  return (
    <div className="page">
      {activeGame ? (
        <div className="game-modal-overlay">
          <div className="game-modal">
            <div className="game-modal-header">
              <h2>{activeGame.emoji} {activeGame.name}</h2>
              <button className="game-close" onClick={() => setActiveGame(null)}>✕</button>
            </div>
            <activeGame.Component onClose={() => setActiveGame(null)} onScore={handleScore} />
          </div>
        </div>
      ) : null}

      <div className="games-hero">
        <h1>🎮 Play, Learn & <span className="cool-text">Cool</span> the Planet!</h1>
        <p>Take Action to Reduce Carbon Emissions</p>
      </div>

      <div className="games-info-bar">
        {user && (
          <div className="gi-card white">
            <div>Hello, <strong>{user.name}!</strong></div>
            <div className="gi-level">{level?.icon} {level?.name}</div>
            <div className="gi-stat">🍃 Points: {user.points}</div>
            <div className="gi-stat">🌊 CO₂ Saved: {user.co2Saved} kg</div>
          </div>
        )}
        <div className="gi-card green">
          <div className="gi-big">1,250,000 kg</div>
          <div className="gi-label">CO₂ Saved</div>
        </div>
        <div className="gi-card blue">
          <div className="gi-big">85,000</div>
          <div className="gi-label">Trees Planted</div>
        </div>
        <div className="gi-card grey">
          <div className="gi-big">50,000+</div>
          <div className="gi-label">Active Players</div>
        </div>
      </div>

      <h2 className="games-section-title">🎮 Climate Games</h2>
      <div className="games-grid">
        {GAMES.map(g => (
          <div key={g.id} className="game-card">
            <div className="game-card-img" style={{ background: `linear-gradient(135deg, ${g.color}22, ${g.color}44)` }}>
              <span className="game-card-emoji">{g.emoji}</span>
              <span className="game-pts-badge">+{g.pts} Points</span>
            </div>
            <div className="game-card-body">
              <h3>{g.name}</h3>
              <p>{g.desc}</p>
              <button className="btn-primary game-play-btn" onClick={() => setActiveGame(g)}
                style={{ background: `linear-gradient(135deg, ${g.color}, ${g.color}bb)` }}>
                Play →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="games-lb">
        <h2>🏆 Leaderboard</h2>
        <div className="games-lb-table">
          <div className="glb-header">
            <span>Rank</span><span>Player</span><span>CO₂ Saved</span>
            <Link to="/leaderboard" className="btn-primary" style={{fontSize:'13px',padding:'6px 14px'}}>View All</Link>
          </div>
          {[
            { rank: '🥇', name: 'EcoWarrior42', co2: '85.2 kg' },
            { rank: '🥈', name: 'GreenQueen', co2: '72.1 kg' },
            { rank: '🥉', name: 'PlanetSaver', co2: '65.8 kg' },
          ].map((r, i) => (
            <div key={i} className="glb-row">
              <span>{r.rank}</span><span>{r.name}</span><span className="glb-co2">{r.co2}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
