import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Navbar.css';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { path: '/games', label: 'Games', icon: '🎮' },
  { path: '/track', label: 'Track', icon: '➕' },
  { path: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
  { path: '/tips', label: 'Tips', icon: '💡' },
  { path: '/profile', label: 'Profile', icon: '👤' },
];

export default function Navbar() {
  const { logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        <span className="brand-icon">🍃</span>
        <span className="brand-name">GreenSteps</span>
      </Link>
      <div className="nav-links">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
      <button className="logout-btn" onClick={handleLogout}>
        <span>↪</span> Logout
      </button>
    </nav>
  );
}
