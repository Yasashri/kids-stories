import { useState } from 'react';
import { Search, Sparkles, Filter } from 'lucide-react';
import storiesData from '../data/stories.json';
import StoryCard from '../components/StoryCard';
import { playPopSound } from '../utils/audio';

function StoriesCatalog({ favorites, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [ageFilter, setAgeFilter] = useState('All');

  const handleResetFilters = () => {
    playPopSound();
    setSearchTerm('');
    setCategoryFilter('All');
    setAgeFilter('All');
  };

  const filteredStories = storiesData.filter((story) => {
    const matchesSearch = 
      story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = 
      categoryFilter === 'All' || story.category === categoryFilter;

    const matchesAge = 
      ageFilter === 'All' || story.ageRange === ageFilter;

    return matchesSearch && matchesCategory && matchesAge;
  });

  return (
    <div className="stories-catalog-page">
      <header className="catalog-header">
        <h1 className="catalog-title">All Magical Stories 📖</h1>
        <p className="catalog-desc">Browse through our collection of stories and pick your adventure!</p>
      </header>

      {/* Filter and Search Bar */}
      <section className="filter-bar">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            className="search-input"
            placeholder="Search stories by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-groups">
          <select 
            className="filter-select"
            value={categoryFilter}
            onChange={(e) => { playPopSound(); setCategoryFilter(e.target.value); }}
          >
            <option value="All">All Topics 🌈</option>
            <option value="Magic & Fantasy">Magic & Fantasy 🦄</option>
            <option value="Animal Friends">Animal Friends 🦁</option>
            <option value="Space & Science">Space & Science 🚀</option>
            <option value="Bedtime Tales">Bedtime Tales 🌟</option>
            <option value="Adventures">Adventures 🚜</option>
          </select>

          <select 
            className="filter-select"
            value={ageFilter}
            onChange={(e) => { playPopSound(); setAgeFilter(e.target.value); }}
          >
            <option value="All">All Ages 👶</option>
            <option value="2-4">Ages 2-4 🧸</option>
            <option value="4-6">Ages 4-6 🎒</option>
          </select>
        </div>
      </section>

      {/* Grid of stories */}
      {filteredStories.length > 0 ? (
        <div className="stories-grid">
          {filteredStories.map((story) => (
            <StoryCard 
              key={story.id} 
              story={story} 
              isFavorite={favorites.includes(story.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-icon">🤷🦁</div>
          <h2 className="no-results-text">Oh no! We couldn't find any stories...</h2>
          <p style={{ color: '#718096' }}>Try searching for another word or changing your filters!</p>
          <button className="reset-btn" onClick={handleResetFilters}>
            Show All Stories 🌟
          </button>
        </div>
      )}
    </div>
  );
}

export default StoriesCatalog;
