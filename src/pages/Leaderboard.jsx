// Leaderboard.jsx
import { useApp } from '../context/AppContext';
import './Leaderboard.css';

export default function Leaderboard() {
  const { getLeaderboard, user } = useApp();
  const board = getLeaderboard();
  const top3 = board.slice(0, 3);
  const rest = board.slice(3);

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div className="page">
      <h1 className="page-title">🏆 Leaderboard</h1>
      <p className="page-sub">See who's making the biggest impact</p>

      <div className="podium">
        {[top3[1], top3[0], top3[2]].map((p, i) => {
          const realRank = i === 0 ? 2 : i === 1 ? 1 : 3;
          return p ? (
            <div key={i} className={`podium-card rank-${realRank}`}>
              <div className="podium-medal">{medals[realRank - 1]}</div>
              <div className="podium-name">{p.name}</div>
              <div className="podium-level">{p.level}</div>
              <div className="podium-pts">{p.points.toLocaleString()}</div>
              <div className="podium-label">eco pts</div>
            </div>
          ) : null;
        })}
      </div>

      <div className="leaderboard-list">
        {rest.map((p, i) => (
          <div key={i} className={`lb-row ${p.isYou ? 'you' : ''}`}>
            <span className="lb-rank">{i + 4}</span>
            <div className="lb-info">
              <div className="lb-name">{p.name} {p.isYou && <span className="you-tag">(You)</span>}</div>
              <div className="lb-level">{p.level} · {p.co2} kg CO₂</div>
            </div>
            <div className="lb-pts">{p.points.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
