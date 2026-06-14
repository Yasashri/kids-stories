import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StoriesCatalog from './pages/StoriesCatalog';
import Favorites from './pages/Favorites';
import Auth from './pages/Auth';
import StoryViewer from './pages/StoryViewer';
import Footer from './components/Footer';
import './styles/main.scss';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('kids_active_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [favorites, setFavorites] = useState(() => {
    if (user) {
      return JSON.parse(localStorage.getItem(`kids_favs_${user.username}`) || '[]');
    }
    return JSON.parse(localStorage.getItem('kids_favs_guest') || '[]');
  });

  // Synchronize favorites state when the user logs in or out
  useEffect(() => {
    const key = user ? `kids_favs_${user.username}` : 'kids_favs_guest';
    setFavorites(JSON.parse(localStorage.getItem(key) || '[]'));
  }, [user]);

  const handleLogin = (userData) => {
    localStorage.setItem('kids_active_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('kids_active_user');
    setUser(null);
  };

  const handleToggleFavorite = (storyId) => {
    setFavorites((prev) => {
      let updated;
      if (prev.includes(storyId)) {
        updated = prev.filter((id) => id !== storyId);
      } else {
        updated = [...prev, storyId];
      }
      
      const key = user ? `kids_favs_${user.username}` : 'kids_favs_guest';
      localStorage.setItem(key, JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar user={user} onLogout={handleLogout} />
        
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  favorites={favorites} 
                  onToggleFavorite={handleToggleFavorite} 
                />
              } 
            />
            <Route 
              path="/stories" 
              element={
                <StoriesCatalog 
                  favorites={favorites} 
                  onToggleFavorite={handleToggleFavorite} 
                />
              } 
            />
            <Route 
              path="/favorites" 
              element={
                <Favorites 
                  favorites={favorites} 
                  onToggleFavorite={handleToggleFavorite} 
                />
              } 
            />
            <Route 
              path="/login" 
              element={
                user ? <Navigate to="/" replace /> : <Auth onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/story/:id" 
              element={<StoryViewer />} 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
