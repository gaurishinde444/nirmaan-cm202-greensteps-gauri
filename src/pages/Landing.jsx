import { Link } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="brand">🍃 <span>GreenSteps</span></div>
        <div className="landing-nav-actions">
          <Link to="/login" className="btn-outline">Log In</Link>
          <Link to="/signup" className="btn-primary">Get Started Free →</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">🌍 Join 50,000+ eco warriors</div>
          <h1>Small Steps.<br />Big <span className="green-text">Impact.</span></h1>
          <p>GreenSteps gamifies your eco-friendly habits so you stay motivated every day. Track actions, earn points, and help save the planet.</p>
          <div className="hero-cta">
            <Link to="/signup" className="btn-primary large">Get Started Free →</Link>
            <Link to="/login" className="btn-outline large">Log In</Link>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="stat"><div className="stat-num">1,250,000 kg</div><div className="stat-label">CO₂ Saved</div></div>
        <div className="stat-divider" />
        <div className="stat"><div className="stat-num">85,000</div><div className="stat-label">Trees Planted</div></div>
        <div className="stat-divider" />
        <div className="stat"><div className="stat-num">50,000+</div><div className="stat-label">Active Players</div></div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <p className="section-sub">GreenSteps gamifies your eco-friendly habits so you stay motivated every day.</p>
        <div className="features-grid">
          {[
            { icon: '🍃', title: 'Log Eco Actions', desc: 'Track daily habits like cycling, recycling, saving water and more.' },
            { icon: '📈', title: 'Track Your Impact', desc: 'See your CO₂ reduction with beautiful charts and statistics.' },
            { icon: '🏆', title: 'Earn Rewards', desc: 'Unlock badges, climb levels and compete on the leaderboard.' },
            { icon: '🔥', title: 'Build Streaks', desc: 'Stay consistent with daily streaks and level up your impact.' },
          ].map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-cta">
        <h2>Ready to make a difference?</h2>
        <p>Join GreenSteps today and start turning small daily actions into a global impact.</p>
        <Link to="/signup" className="btn-primary large white-btn">Get Started Free →</Link>
      </section>
    </div>
  );
}
