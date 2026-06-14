import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import storiesData from '../data/stories.json';
import StoryCard from '../components/StoryCard';
import { playPopSound } from '../utils/audio';

const CATEGORIES = [
  { name: 'All', class: 'cat-all', emoji: '📚' },
  { name: 'Magic & Fantasy', class: 'cat-magic', emoji: '🦄' },
  { name: 'Animal Friends', class: 'cat-animal', emoji: '🦁' },
  { name: 'Space & Science', class: 'cat-space', emoji: '🚀' },
  { name: 'Bedtime Tales', class: 'cat-bedtime', emoji: '🌟' },
  { name: 'Adventures', class: 'cat-adventure', emoji: '🚜' }
];

function Home({ favorites, onToggleFavorite }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleCategorySelect = (categoryName) => {
    playPopSound();
    setSelectedCategory(categoryName);
  };

  // Filter stories based on category
  const filteredStories = selectedCategory === 'All' 
    ? storiesData 
    : storiesData.filter(s => s.category === selectedCategory);

  // Show only 4 stories on the landing page for clean layout
  const displayedStories = filteredStories.slice(0, 4);

  return (
    <div className="home-page">
      {/* Playful Welcome Banner */}
      <header className="welcome-banner">
        {/* Animated clouds */}
        <div className="cloud-bg floating">☁️</div>
        <div className="cloud-bg cloud-right floating">☁️</div>

        <h1 className="banner-title">
          Welcome to <span>KidsTales!</span>
        </h1>
        <p className="banner-subtitle">
          Discover a magical world of picture stories, cute animal friends, and starry bedtime tales. Perfect for kids under 6! 🌈✨
        </p>
        <Link 
          to="/stories" 
          className="banner-cta"
          onClick={playPopSound}
        >
          <span>Start Reading</span>
          <ArrowRight size={22} />
        </Link>
      </header>

      {/* Categories Bubble Selector */}
      <section>
        <h2 className="home-section-title">
          <Sparkles className="title-icon" />
          <span>Pick a Story Topic!</span>
        </h2>
        
        <div className="categories-bubble-container">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              className={`category-bubble ${cat.class} ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => handleCategorySelect(cat.name)}
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured/Filtered Stories Preview */}
      <section>
        <h2 className="home-section-title">
          <span>{selectedCategory === 'All' ? 'Our Favorite Stories' : `${selectedCategory} Stories`}</span>
        </h2>

        <div className="stories-grid">
          {displayedStories.map((story) => (
            <StoryCard 
              key={story.id} 
              story={story} 
              isFavorite={favorites.includes(story.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>

        {filteredStories.length > 4 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
            <Link 
              to="/stories" 
              className="banner-cta"
              style={{ background: '#4DD0E1', boxShadow: '0 8px 16px rgba(77, 208, 225, 0.25)' }}
              onClick={playPopSound}
            >
              <span>See All {filteredStories.length} Stories</span>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
