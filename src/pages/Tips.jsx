import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Tips.css';

const CATS = ['All', 'Energy', 'Transport', 'Waste', 'Water', 'Lifestyle'];

const CAT_ICONS = {
  Energy: '⚡',
  Transport: '🚌',
  Waste: '♻️',
  Water: '💧',
  Lifestyle: '🌿',
};

export default function Tips() {
  const { TIPS } = useApp();
  const [cat, setCat] = useState('All');

  const filtered = cat === 'All' ? TIPS : TIPS.filter(t => t.category === cat);

  return (
    <div className="page">
      <h1 className="page-title">💡 Climate Tips</h1>
      <p className="page-sub">Daily tips to reduce your carbon footprint</p>

      <div className="filter-chips">
        {CATS.map(c => (
          <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div className="tips-grid">
        {filtered.map((tip, i) => (
          <div key={i} className="tip-card">
            <div className="tip-icon">{CAT_ICONS[tip.category] || '💡'}</div>
            <div className="tip-content">
              <p className="tip-text">{tip.text}</p>
              <span className={`tip-badge badge-chip ${tip.category === 'Energy' ? 'orange' : tip.category === 'Water' ? 'blue' : 'green'}`}>
                {tip.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
