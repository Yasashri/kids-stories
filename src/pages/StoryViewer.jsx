import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Volume2, VolumeX, ArrowLeft, RotateCcw, BookOpen } from 'lucide-react';
import storiesData from '../data/stories.json';
import { getPlaceholderImage } from '../utils/placeholders';
import { playPopSound, playPageTurnSound, playSuccessSound } from '../utils/audio';
import KidsModal from '../components/KidsModal';

function StoryViewer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState('');
  const [isReadingAloud, setIsReadingAloud] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'finish',
    title: '',
    message: '',
    children: null
  });
  const synthRef = useRef(null);
  const touchStartRef = useRef(0);

  const handleCloseModal = () => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

  const handleTouchStart = (e) => {
    touchStartRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartRef.current - touchEndX;

    // Swipe left -> next page
    if (diff > 50) {
      handleNextPage();
    }
    // Swipe right -> prev page
    else if (diff < -50) {
      handlePrevPage();
    }
  };

  // Load story data
  useEffect(() => {
    const foundStory = storiesData.find((s) => s.id === id);
    if (foundStory) {
      setStory(foundStory);
      setCurrentPage(1);
      handleCloseModal();
    } else {
      navigate('/stories');
    }
  }, [id, navigate]);

  // Handle Speech Synthesis
  useEffect(() => {
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const speakText = (text) => {
    if (!synthRef.current) return;
    synthRef.current.cancel(); // Stop any current speech

    if (!isReadingAloud) return;

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = synthRef.current.getVoices();
    
    // Attempt to find a high-quality friendly voice
    const preferredVoice = 
      voices.find(v => v.lang.includes('en') && v.name.toLowerCase().includes('google')) ||
      voices.find(v => v.lang.includes('en') && v.name.toLowerCase().includes('natural')) ||
      voices.find(v => v.lang.includes('en')) ||
      voices[0];

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.pitch = 1.35; // Slightly higher pitch for kid-friendliness
    utterance.rate = 0.85;  // Slightly slower reading speed for easy comprehension
    
    utterance.onend = () => {
      // Could auto-advance slide here if desired, but manual is better for kids to control
    };

    synthRef.current.speak(utterance);
  };

  // Speak when page changes or voice mode toggled
  useEffect(() => {
    if (story && story.slides[currentPage - 1]) {
      speakText(story.slides[currentPage - 1].text);
    }
  }, [currentPage, isReadingAloud, story]);

  if (!story) {
    return <div className="main-content">Loading storybook... 📚</div>;
  }

  const totalPages = story.slides.length;
  const currentSlide = story.slides[currentPage - 1];
  const imageUrl = getPlaceholderImage(story.theme, currentPage);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      playPageTurnSound();
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      playPageTurnSound();
      setCurrentPage(currentPage + 1);
    } else {
      // Reached the end of the story!
      playSuccessSound();
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      setModalConfig({
        isOpen: true,
        type: 'finish',
        title: 'Fantastic Reading! 🏆',
        message: `You successfully finished "${story.title}"! You did a super-duper job! 🌈✨`,
        children: (
          <>
            <button className="modal-btn replay-btn" onClick={restartStory}>
              <RotateCcw size={18} />
              <span>Read Again</span>
            </button>
            <Link 
              to="/stories" 
              className="modal-btn back-catalog-btn"
              onClick={() => { playPopSound(); handleCloseModal(); }}
            >
              <BookOpen size={18} />
              <span>More Stories</span>
            </Link>
          </>
        )
      });
    }
  };

  const handleGoToPage = (e) => {
    e.preventDefault();
    const parsedPage = parseInt(pageInput, 10);
    if (parsedPage >= 1 && parsedPage <= totalPages) {
      playPageTurnSound();
      setCurrentPage(parsedPage);
      setPageInput('');
    } else {
      playPopSound();
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Oh Oh! 🦁',
        message: `That page doesn't exist! Please pick a page between 1 and ${totalPages} so we can keep reading! 🌟`,
        children: null
      });
    }
  };

  const toggleReadAloud = () => {
    playPopSound();
    setIsReadingAloud(!isReadingAloud);
  };

  const restartStory = () => {
    playPopSound();
    setCurrentPage(1);
    handleCloseModal();
  };

  return (
    <div className="story-viewer-page">
      <div className="main-content" style={{ maxWidth: '960px' }}>
        
        {/* Back Link */}
        <Link to="/stories" className="viewer-back-btn" onClick={playPopSound}>
          <ArrowLeft size={16} />
          <span>All Stories</span>
        </Link>

        {/* Outer Book Frame Container */}
        <div className="book-container" style={{ borderColor: story.color || '#FFFFFF' }}>
          
          {/* Header Bar */}
          <div className="book-header">
            {/* Spinning decorative sun */}
            <div className="viewer-decoration" title="Smiling Sun">☀️</div>
            
            {/* Story Title Pill */}
            <div className="story-title-pill">
              <h2 className="story-title-text">{story.title}</h2>
            </div>
            
            {/* Read Aloud voice button */}
            <button 
              className={`audio-speech-btn ${isReadingAloud ? 'playing' : ''}`}
              onClick={toggleReadAloud}
              title={isReadingAloud ? "Turn off Voice" : "Read to me!"}
            >
              {isReadingAloud ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
          </div>

          {/* Picture Stage */}
          <div 
            className="slide-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Main illustration */}
            <img 
              src={imageUrl} 
              alt={`Page ${currentPage}`} 
              className="slide-image"
            />

            {/* Left navigation arrow */}
            {currentPage > 1 && (
              <button 
                className="nav-arrow prev-arrow" 
                onClick={handlePrevPage}
                aria-label="Previous Page"
              >
                <ChevronLeft size={32} />
              </button>
            )}

            {/* Right navigation arrow */}
            <button 
              className="nav-arrow next-arrow" 
              onClick={handleNextPage}
              aria-label="Next Page"
            >
              <ChevronRight size={32} />
            </button>

          </div>

          {/* Slide story text bubble overlay (Moved below slide stage for clean mobile layout) */}
          <div className="slide-text-overlay">
            <span className="sparkle-icon">✨</span>
            <p className="slide-text">{currentSlide.text}</p>
          </div>

          {/* Book Footer Controls (Matches image layout) */}
          <div className="book-footer-controls">
            
            {/* Dot page indicators */}
            <div className="dots-container">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={`dot ${currentPage === i + 1 ? 'active' : ''}`}
                  onClick={() => {
                    playPageTurnSound();
                    setCurrentPage(i + 1);
                  }}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>

            {/* Fraction Page Indicator */}
            <div className="fraction-indicator">
              <BookOpen size={18} className="book-icon" />
              <span>{currentPage} / {totalPages}</span>
            </div>

            {/* Quick page jump inputs */}
            <form className="quick-jump-controls" onSubmit={handleGoToPage}>
              <button 
                type="button" 
                className={`jump-btn ${currentPage === 1 ? 'disabled' : ''}`}
                onClick={handlePrevPage}
              >
                -
              </button>
              <input
                type="number"
                className="jump-input"
                placeholder="Page"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                min={1}
                max={totalPages}
              />
              <button type="submit" className="go-btn">Go</button>
              <button 
                type="button" 
                className={`jump-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                onClick={handleNextPage}
              >
                +
              </button>
            </form>

          </div>
        </div>

      </div>

      {/* Global Kids Modal */}
      <KidsModal
        isOpen={modalConfig.isOpen}
        onClose={handleCloseModal}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
      >
        {modalConfig.children}
      </KidsModal>
    </div>
  );
}

export default StoryViewer;
