import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Sparkles } from 'lucide-react';
import { playPopSound, playSuccessSound } from '../utils/audio';
import KidsModal from '../components/KidsModal';

const AVATARS = ['🦁', '🐯', '🐼', '🐨', '🦊', '🐰', '🦄', '🦖', '🐙', '🐸', '🐶', '🐱'];

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('🦁');
  const [error, setError] = useState('');
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: '',
    message: ''
  });
  const navigate = useNavigate();

  const handleTabChange = (loginState) => {
    playPopSound();
    setIsLogin(loginState);
    setError('');
  };

  const handleAvatarSelect = (emoji) => {
    playPopSound();
    setAvatar(emoji);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setModalConfig({
        isOpen: true,
        title: 'Hey Friend! 🦁',
        message: 'We need to know your name before we can start our reading journey! Please type your name. 🌟'
      });
      return;
    }

    playSuccessSound();

    if (isLogin) {
      // Simple Mock Login
      const savedUsers = JSON.parse(localStorage.getItem('kids_users') || '[]');
      const existingUser = savedUsers.find(
        (u) => u.username.toLowerCase() === username.trim().toLowerCase()
      );

      if (existingUser) {
        onLogin(existingUser);
        navigate('/');
      } else {
        // If user doesn't exist, create a new one automatically to keep it friendly!
        const newUser = { username: username.trim(), avatar };
        savedUsers.push(newUser);
        localStorage.setItem('kids_users', JSON.stringify(savedUsers));
        onLogin(newUser);
        navigate('/');
      }
    } else {
      // Mock Register
      const savedUsers = JSON.parse(localStorage.getItem('kids_users') || '[]');
      const userExists = savedUsers.some(
        (u) => u.username.toLowerCase() === username.trim().toLowerCase()
      );

      if (userExists) {
        setModalConfig({
          isOpen: true,
          title: 'Name Already Taken! 🐰',
          message: 'That name is already in our list. Try adding a little number or using another cool name! 🌟'
        });
        return;
      }

      const newUser = { username: username.trim(), avatar };
      savedUsers.push(newUser);
      localStorage.setItem('kids_users', JSON.stringify(savedUsers));
      onLogin(newUser);
      navigate('/');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-tab-buttons">
          <button 
            className={`tab-btn ${isLogin ? 'active' : ''}`}
            onClick={() => handleTabChange(true)}
          >
            Log In
          </button>
          <button 
            className={`tab-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => handleTabChange(false)}
          >
            Sign Up
          </button>
        </div>

        <h2 className="auth-title">
          {isLogin ? 'Welcome Back!' : 'Create an Account'}
        </h2>
        <p className="auth-subtitle">
          {isLogin ? 'Ready to read some magical stories?' : 'Choose your avatar and enter your name to start!'}
        </p>

        {error && <p style={{ color: '#FF4B8B', fontWeight: 'bold', marginBottom: '1rem' }}>{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">Your Name</label>
            <input 
              type="text" 
              id="username"
              className="form-input"
              placeholder="e.g. Leo, Bella, Sam" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={15}
            />
          </div>

          {!isLogin && (
            <div className="avatar-selector">
              <label className="avatar-label">Choose your animal avatar!</label>
              <div className="avatar-grid">
                {AVATARS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    className={`avatar-option ${avatar === emoji ? 'selected' : ''}`}
                    onClick={() => handleAvatarSelect(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button type="submit" className="auth-submit-btn">
            {isLogin ? 'Let’s Play! 🚀' : 'Create Account 🌈'}
          </button>
        </form>
      </div>

      {/* Reusable Kids Modal for validation alerts */}
      <KidsModal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
        type="error"
        title={modalConfig.title}
        message={modalConfig.message}
      />
    </div>
  );
}

export default Auth;
