import { Link } from 'react-router-dom';
import { Heart, Sparkles, Star } from 'lucide-react';
import { playPopSound } from '../utils/audio';

function Footer() {
  const handleLinkClick = () => {
    playPopSound();
  };

  return (
    <footer className="footer">
      {/* Decorative Top Wave / Cloud border */}
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C150,100 350,20 500,60 C650,100 850,20 1000,60 C1150,100 1200,80 1200,80 L1200,120 L0,120 Z" fill="#FFFBF5"></path>
        </svg>
      </div>

      <div className="footer-inner">
        <div className="footer-grid">
          
          {/* Logo & Description */}
          <div className="footer-brand">
            <h3 className="footer-logo">
              <span className="star-logo">⭐</span> KidsTales
            </h3>
            <p className="footer-desc">
              Discover a magical world of picture books, cute safari friends, and dreamy bedtime stories. Crafted with love for little learners! 🌈✨
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-group">
            <h4 className="footer-title">Fun Pages</h4>
            <div className="footer-links">
              <Link to="/" onClick={handleLinkClick}>🌈 Home</Link>
              <Link to="/stories" onClick={handleLinkClick}>📖 Stories</Link>
              <Link to="/favorites" onClick={handleLinkClick}>💖 Favorites</Link>
            </div>
          </div>

          {/* Interactive Mascot Area */}
          <div className="footer-mascots">
            <h4 className="footer-title">Say Hello!</h4>
            <div className="mascot-row">
              <span className="footer-mascot" title="Lion Cub">🦁</span>
              <span className="footer-mascot" title="Baby Bunny">🐰</span>
              <span className="footer-mascot" title="Little Unicorn">🦄</span>
              <span className="footer-mascot" title="Happy Robot">🚀</span>
              <span className="footer-mascot" title="Baby Dinosaur">🦖</span>
            </div>
            <p className="footer-parent-note">
              🧸 <strong>Parent Tip:</strong> Ask your child what happens next in the story to boost their imagination!
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} KidsTales. Made with <Heart size={14} fill="#FF4B8B" color="#FF4B8B" /> and <Sparkles size={14} color="#FFD54F" fill="#FFD54F" /> for children under 6.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
