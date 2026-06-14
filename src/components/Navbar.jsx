import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Star, Home, BookOpen, Heart, LogIn, LogOut, User } from 'lucide-react';
import { playPopSound } from '../utils/audio';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleNavClick = () => {
    playPopSound();
  };

  const handleLogoutClick = () => {
    playPopSound();
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-logo" onClick={handleNavClick}>
          <span className="star-logo">⭐</span>
          <span>KidsTales</span>
        </Link>

        <div className="nav-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-btn home-btn ${isActive ? 'active' : ''}`}
            onClick={handleNavClick}
          >
            <Home size={18} />
            <span>Home</span>
          </NavLink>

          <NavLink 
            to="/stories" 
            className={({ isActive }) => `nav-btn stories-btn ${isActive ? 'active' : ''}`}
            onClick={handleNavClick}
          >
            <BookOpen size={18} />
            <span>Stories</span>
          </NavLink>

          <NavLink 
            to="/favorites" 
            className={({ isActive }) => `nav-btn favs-btn ${isActive ? 'active' : ''}`}
            onClick={handleNavClick}
          >
            <Heart size={18} />
            <span>Favorites</span>
          </NavLink>

          {user ? (
            <div className="nav-user">
              <span className="user-avatar" title="Your Avatar">{user.avatar || '🦁'}</span>
              <span className="user-name">{user.username}</span>
              <button 
                className="logout-btn" 
                onClick={handleLogoutClick}
                title="Log Out"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <NavLink 
              to="/login" 
              className={({ isActive }) => `nav-btn auth-btn ${isActive ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              <LogIn size={18} />
              <span>Login</span>
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
