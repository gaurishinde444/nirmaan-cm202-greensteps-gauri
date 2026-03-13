import { useApp } from '../context/AppContext';
import './Profile.css';

export default function Profile() {
  const { user, getLevel, getEarnedBadges, BADGES, activityLog } = useApp();
  if (!user) return null;

  const level = getLevel(user.points);
  const earnedBadges = getEarnedBadges();

  return (
    <div className="page">
      <div className="profile-hero">
        <div className="profile-avatar">{user.name?.charAt(0).toUpperCase()}</div>
        <div className="profile-info">
          <h1>{user.name}</h1>
          <p className="profile-email">{user.email}</p>
          <span className="profile-level-badge">{level.icon} {level.name} · Level {['Eco Starter','Green Explorer','Climate Protector','Earth Guardian','Climate Hero'].indexOf(level.name) + 1}</span>
        </div>
      </div>

      <div className="profile-stats">
        <div className="profile-stat-card">
          <div className="psc-icon">🍃</div>
          <div className="psc-label">Eco Points</div>
          <div className="psc-value">{user.points}</div>
        </div>
        <div className="profile-stat-card">
          <div className="psc-icon">🔥</div>
          <div className="psc-label">Current Streak</div>
          <div className="psc-value">{user.streak} days</div>
        </div>
        <div className="profile-stat-card">
          <div className="psc-icon">🌊</div>
          <div className="psc-label">CO₂ Saved</div>
          <div className="psc-value">{user.co2Saved} kg</div>
        </div>
        <div className="profile-stat-card">
          <div className="psc-icon">📅</div>
          <div className="psc-label">Joined</div>
          <div className="psc-value psc-date">{user.joinedDate}</div>
        </div>
      </div>

      <div className="card badges-section">
        <h2>🏅 Badges Earned ({earnedBadges.length}/{BADGES.length})</h2>
        <div className="badges-full-grid">
          {BADGES.map(b => {
            const earned = earnedBadges.find(e => e.id === b.id);
            return (
              <div key={b.id} className={`badge-full-card ${earned ? 'earned' : 'locked'}`}>
                <div className="bfc-icon">{b.icon}</div>
                <div className="bfc-name">{b.name}</div>
                <div className="bfc-desc">{b.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card activity-history">
        <h2>Activity History</h2>
        {activityLog.length === 0
          ? <p className="empty-state">No activities yet.</p>
          : <div className="history-list">
              {activityLog.map((a, i) => (
                <div key={i} className="history-item">
                  <span className="history-icon">{a.icon}</span>
                  <div className="history-info">
                    <div className="history-name">{a.name}</div>
                    <div className="history-time">{new Date(a.timestamp).toLocaleDateString('en-US', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })}</div>
                  </div>
                  <div className="history-pts">+{a.points} pts</div>
                </div>
              ))}
            </div>
        }
      </div>
    </div>
  );
}
