import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const DarkMode = ({ isDarkMode, setIsDarkMode }) => {
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <button 
      onClick={() => setIsDarkMode(!isDarkMode)}
      className="dark-mode-btn"
      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDarkMode ? (
        <Sun size={24} className="theme-icon" />
      ) : (
        <Moon size={24} className="theme-icon" />
      )}
    </button>
  );
};

export default DarkMode;