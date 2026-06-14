import { Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import storiesData from '../data/stories.json';
import StoryCard from '../components/StoryCard';
import { playPopSound } from '../utils/audio';

function Favorites({ favorites, onToggleFavorite }) {
  const favoriteStories = storiesData.filter((story) => 
    favorites.includes(story.id)
  );

  return (
    <div className="favorites-page">
      <header className="favorites-header">
        <h1 className="favorites-title">
          <Heart className="heart-icon" fill="#FF4B8B" />
          <span>My Favorite Stories</span>
        </h1>
        <p className="favorites-desc">Your personal treasure chest of stories you love the most!</p>
      </header>

      {favoriteStories.length > 0 ? (
        <div className="stories-grid">
          {favoriteStories.map((story) => (
            <StoryCard 
              key={story.id} 
              story={story} 
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-favorites">
          <div className="empty-icon">💖✨</div>
          <h2 className="empty-title">Your treasure chest is empty!</h2>
          <p style={{ color: '#718096', fontWeight: 'bold' }}>
            Click the heart button on any story card to save it here.
          </p>
          <Link 
            to="/stories" 
            className="browse-btn"
            onClick={playPopSound}
          >
            Go Find Stories 🚀
          </Link>
        </div>
      )}
    </div>
  );
}

export default Favorites;
