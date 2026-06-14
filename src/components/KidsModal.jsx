import { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { playPopSound } from '../utils/audio';

function KidsModal({ 
  isOpen, 
  onClose, 
  type = 'info', // 'success' | 'error' | 'finish' | 'info'
  title, 
  message, 
  children 
}) {
  
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCloseClick = () => {
    playPopSound();
    onClose();
  };

  // Select animated icon and classes based on type
  const getIconAndClass = () => {
    switch (type) {
      case 'finish':
        return {
          icon: '🏆✨',
          cssClass: 'modal-finish',
          bgDecoration: '🌈🎈'
        };
      case 'success':
        return {
          icon: '🎉💖',
          cssClass: 'modal-success',
          bgDecoration: '✨🌟'
        };
      case 'error':
        return {
          icon: '🦁⚠️',
          cssClass: 'modal-error',
          bgDecoration: '🍪🍂'
        };
      default:
        return {
          icon: '📖💡',
          cssClass: 'modal-info',
          bgDecoration: '☁️🌸'
        };
    }
  };

  const { icon, cssClass, bgDecoration } = getIconAndClass();

  return (
    <div className="kids-modal-backdrop">
      <div className={`kids-modal-content ${cssClass}`}>
        
        {/* Decorative background bubbles */}
        <div className="modal-deco-bubble bubble-1">{bgDecoration.slice(0, 2)}</div>
        <div className="modal-deco-bubble bubble-2">{bgDecoration.slice(2, 4)}</div>
        
        {/* Close Button */}
        <button 
          className="modal-close-btn" 
          onClick={handleCloseClick}
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Animated Icon Container */}
        <div className="modal-icon-container">
          <span className="modal-icon">{icon.slice(0, 2)}</span>
          {icon.length > 2 && <span className="modal-sparkle">{icon.slice(2)}</span>}
        </div>

        {/* Title & Message */}
        <h3 className="modal-title">{title}</h3>
        <p className="modal-message">{message}</p>

        {/* Custom actions (buttons) */}
        {children ? (
          <div className="modal-actions">
            {children}
          </div>
        ) : (
          <div className="modal-actions">
            <button className="modal-ok-btn" onClick={handleCloseClick}>
              Okay! 🌟
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default KidsModal;
