import React, { useState } from 'react';
import { History, BarChart3 } from 'lucide-react';

// Import Components
import Header from './components/Header';
import BirthForm from './components/BirthForm';
import HoroscopeHeader from './components/HoroscopeHeader';
import InfoGrid from './components/InfoGrid';
import CosmicReading from './components/CosmicReading';
import ActionButtons from './components/ActionButtons';
import HistoryView from './components/HistoryView';
import CompatibilityChecker from './components/CompatibilityChecker';
import DailyHoroscope from './components/DailyHoroscope';
import ZodiacTraits from './components/ZodiacTraits';
import Favorites from './components/Favorites';
import DarkMode from './components/DarkMode';


// Import Utils
import { zodiacData } from './utils/zodiacData';
import { getZodiacSign } from './utils/horoscopeUtils';

// Import Styles
import './styles/App.css';

const App = () => {
  // State for form and horoscope
  const [showForm, setShowForm] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [horoscope, setHoroscope] = useState(null);
  const [history, setHistory] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    fatherName: '',
    birthDate: '',
    birthTime: '',
    birthPlace: ''
  });

  // State for new features
  const [showCompatibility, setShowCompatibility] = useState(false);
  const [showTraits, setShowTraits] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showDailyHoroscope, setShowDailyHoroscope] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Handle form submission and generate horoscope
  const handleSubmit = () => {
    const sign = getZodiacSign(formData.birthDate);
    const data = zodiacData[sign];
    const birthDate = new Date(formData.birthDate);
    const age = new Date().getFullYear() - birthDate.getFullYear();

    const newHoroscope = {
      ...formData,
      sign,
      age,
      ...data,
      timestamp: new Date().toLocaleString()
    };

    setHoroscope(newHoroscope);
    setHistory([newHoroscope, ...history.slice(0, 9)]);
    setShowForm(false);
  };

  // Handle share functionality
  const handleShare = () => {
    const text = `🌟 My Cosmic Blueprint:\n${horoscope.name} (${horoscope.sign})\nLucky Numbers: ${horoscope.lucky}\nLucky Color: ${horoscope.color}\n\n#Futuristics #Horoscope`;
    navigator.clipboard.writeText(text);
    alert('Horoscope copied to clipboard!');
  };

  // Handle download functionality
  const handleDownload = () => {
    const text = `HOROSCOPE READING\n${new Date().toLocaleDateString()}\n\nName: ${horoscope.name}\nFather's Name: ${horoscope.fatherName}\nBirth Date: ${new Date(horoscope.birthDate).toLocaleDateString()}\nBirth Time: ${horoscope.birthTime}\nBirth Place: ${horoscope.birthPlace}\n\nZodiac Sign: ${horoscope.sign}\nElement: ${horoscope.element}\nRuling Planet: ${horoscope.planet}\nLucky Numbers: ${horoscope.lucky}\nLucky Color: ${horoscope.color}\nAge: ${horoscope.age} years`;
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `horoscope_${horoscope.name}.txt`;
    a.click();
  };

  // Add to favorites
  const addToFavorites = () => {
    if (horoscope && !favorites.find(fav => fav.name === horoscope.name && fav.birthDate === horoscope.birthDate)) {
      setFavorites([...favorites, horoscope]);
      alert('Added to favorites!');
    } else {
      alert('Already in favorites!');
    }
  };

  return (
    <div className="app">
      {/* Dark Mode Toggle */}
      <DarkMode isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      <div className="container">
        {/* Header Component */}
        <Header />

        {/* Show Form or Horoscope */}
        {showForm ? (
          <>
            {/* Birth Form Component */}
            <BirthForm 
              formData={formData} 
              setFormData={setFormData} 
              onSubmit={handleSubmit} 
            />

            {/* Additional Buttons for Form View */}
            <div className="form-action-buttons">
              {history.length > 0 && (
                <button 
                  onClick={() => setShowHistory(true)}
                  className="history-btn"
                >
                  <History size={20} />
                  View Reading History
                </button>
              )}

              {history.length > 0 && (
                <button 
                  onClick={() => setShowStats(true)}
                  className="stats-btn"
                >
                  <BarChart3 size={20} />
                  View Statistics
                </button>
              )}
            </div>
          </>
        ) : horoscope && (
          <div className="card">
            {/* Horoscope Header Component */}
            <HoroscopeHeader horoscope={horoscope} />

            {/* Info Grid Component */}
            <InfoGrid horoscope={horoscope} />

            {/* Daily Horoscope Component */}
            <DailyHoroscope sign={horoscope.sign} />

            {/* Cosmic Reading Component */}
            <CosmicReading horoscope={horoscope} />

            {/* Feature Buttons Section */}
            <div className="feature-buttons">
              <button 
                onClick={() => setShowCompatibility(true)}
                className="feature-btn compatibility-btn"
                title="Check compatibility with another zodiac sign"
              >
                💕 Check Compatibility
              </button>
              
              <button 
                onClick={() => setShowTraits(true)}
                className="feature-btn traits-btn"
                title="View traits of your zodiac sign"
              >
                ℹ️ View Traits
              </button>

              <button 
                onClick={addToFavorites}
                className="feature-btn favorites-btn"
                title="Add this reading to favorites"
              >
                ⭐ Save to Favorites
              </button>

              <button 
                onClick={() => setShowFavorites(true)}
                className="feature-btn favorites-btn"
                title="View all saved readings"
              >
                🎯 My Favorites ({favorites.length})
              </button>
            </div>

            {/* Action Buttons Component */}
            <ActionButtons 
              onReset={() => setShowForm(true)} 
              onShare={handleShare}
              onDownload={handleDownload}
            />
          </div>
        )}

        {/* History Modal Component */}
        {showHistory && (
          <HistoryView 
            history={history} 
            onSelect={(item) => {
              setHoroscope(item);
              setShowForm(false);
              setShowHistory(false);
            }}
            onClose={() => setShowHistory(false)}
          />
        )}

        {/* Compatibility Checker Modal */}
        {showCompatibility && horoscope && (
          <CompatibilityChecker 
            mySign={horoscope.sign} 
            onClose={() => setShowCompatibility(false)} 
          />
        )}

        {/* Traits Modal */}
        {showTraits && horoscope && (
          <ZodiacTraits 
            sign={horoscope.sign} 
            onClose={() => setShowTraits(false)} 
          />
        )}

        {/* Favorites Modal */}
        {showFavorites && (
          <Favorites 
            favorites={favorites} 
            onSelect={(item) => {
              setHoroscope(item);
              setShowForm(false);
              setShowFavorites(false);
            }}
            onRemove={(idx) => setFavorites(favorites.filter((_, i) => i !== idx))}
            onClose={() => setShowFavorites(false)}
          />
        )}

      </div>
    </div>
  );
};

export default App;