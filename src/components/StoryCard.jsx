import { Heart, Play, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getPlaceholderImage } from '../utils/placeholders';
import { playPopSound, playSparkleSound } from '../utils/audio';

function StoryCard({ story, isFavorite, onToggleFavorite }) {
  const navigate = useNavigate();
  const coverUrl = getPlaceholderImage(story.theme || 'adventure', 1);

  const handleCardClick = () => {
    playPopSound();
    navigate(`/story/${story.id}`);
  };

  const handleFavClick = (e) => {
    e.stopPropagation(); // Avoid triggering card navigation
    playSparkleSound();
    onToggleFavorite(story.id);
  };

  // Determine category emoji
  const getCategoryEmoji = (cat) => {
    switch (cat) {
      case 'Magic & Fantasy': return '🦄';
      case 'Animal Friends': return '🦁';
      case 'Space & Science': return '🚀';
      case 'Bedtime Tales': return '🌟';
      case 'Adventures': return '🚜';
      default: return '📖';
    }
  };

  return (
    <div 
      className="story-card" 
      onClick={handleCardClick}
      style={{ backgroundColor: story.color || '#FFFFFF' }}
    >
      <div className="card-img-container">
        <img src={coverUrl} alt={story.title} className="card-img" />
        <div className="card-badge">
          <span>{getCategoryEmoji(story.category)}</span>
          <span>Ages {story.ageRange}</span>
        </div>
        <button 
          className={`card-fav-btn ${isFavorite ? 'is-favorite' : ''}`}
          onClick={handleFavClick}
          aria-label="Add to favorites"
        >
          <Heart size={20} fill={isFavorite ? '#FF4B8B' : 'none'} stroke={isFavorite ? '#FF4B8B' : 'currentColor'} />
        </button>
      </div>

      <div className="card-body">
        <div>
          <h3 className="card-title">{story.title}</h3>
          <p className="card-desc">{story.description}</p>
        </div>

        <div className="card-footer">
          <span className="card-tag">{story.category}</span>
          <button className="card-play-btn">
            <Play size={14} fill="currentColor" />
            <span>Read</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default StoryCard;
