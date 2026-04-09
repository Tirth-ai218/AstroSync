import React, { useState } from 'react';
import { Heart, Flame } from 'lucide-react';
import { zodiacData } from '../utils/zodiacData';
import { getZodiacSign } from '../utils/horoscopeUtils';

const CompatibilityChecker = ({ mySign, onClose }) => {
  const [partnerDate, setPartnerDate] = useState('');
  const [compatibility, setCompatibility] = useState(null);

  const compatibilityMatrix = {
    Aries: { Aries: 75, Taurus: 60, Gemini: 85, Cancer: 50, Leo: 90, Virgo: 40, Libra: 70, Scorpio: 65, Sagittarius: 88, Capricorn: 55, Aquarius: 80, Pisces: 45 },
    Taurus: { Aries: 60, Taurus: 80, Gemini: 50, Cancer: 85, Leo: 55, Virgo: 90, Libra: 65, Scorpio: 70, Sagittarius: 45, Capricorn: 88, Aquarius: 50, Pisces: 80 },
    Gemini: { Aries: 85, Taurus: 50, Gemini: 70, Cancer: 60, Leo: 75, Virgo: 85, Libra: 90, Scorpio: 50, Sagittarius: 80, Capricorn: 65, Aquarius: 95, Pisces: 55 },
    Cancer: { Aries: 50, Taurus: 85, Gemini: 60, Cancer: 80, Leo: 55, Virgo: 80, Libra: 65, Scorpio: 90, Sagittarius: 45, Capricorn: 70, Aquarius: 55, Pisces: 85 },
    Leo: { Aries: 90, Taurus: 55, Gemini: 75, Cancer: 55, Leo: 80, Virgo: 45, Libra: 85, Scorpio: 60, Sagittarius: 90, Capricorn: 50, Aquarius: 70, Pisces: 60 },
    Virgo: { Aries: 40, Taurus: 90, Gemini: 85, Cancer: 80, Leo: 45, Virgo: 75, Libra: 70, Scorpio: 65, Sagittarius: 50, Capricorn: 85, Aquarius: 60, Pisces: 90 },
    Libra: { Aries: 70, Taurus: 65, Gemini: 90, Cancer: 65, Leo: 85, Virgo: 70, Libra: 80, Scorpio: 55, Sagittarius: 75, Capricorn: 60, Aquarius: 90, Pisces: 70 },
    Scorpio: { Aries: 65, Taurus: 70, Gemini: 50, Cancer: 90, Leo: 60, Virgo: 65, Libra: 55, Scorpio: 85, Sagittarius: 60, Capricorn: 80, Aquarius: 50, Pisces: 90 },
    Sagittarius: { Aries: 88, Taurus: 45, Gemini: 80, Cancer: 45, Leo: 90, Virgo: 50, Libra: 75, Scorpio: 60, Sagittarius: 75, Capricorn: 55, Aquarius: 85, Pisces: 65 },
    Capricorn: { Aries: 55, Taurus: 88, Gemini: 65, Cancer: 70, Leo: 50, Virgo: 85, Libra: 60, Scorpio: 80, Sagittarius: 55, Capricorn: 80, Aquarius: 65, Pisces: 70 },
    Aquarius: { Aries: 80, Taurus: 50, Gemini: 95, Cancer: 55, Leo: 70, Virgo: 60, Libra: 90, Scorpio: 50, Sagittarius: 85, Capricorn: 65, Aquarius: 75, Pisces: 60 },
    Pisces: { Aries: 45, Taurus: 80, Gemini: 55, Cancer: 85, Leo: 60, Virgo: 90, Libra: 70, Scorpio: 90, Sagittarius: 65, Capricorn: 70, Aquarius: 60, Pisces: 80 }
  };

  const handleCheck = () => {
    if (!partnerDate) return;
    const partnerSign = getZodiacSign(partnerDate);
    const score = compatibilityMatrix[mySign][partnerSign] || 70;
    setCompatibility({ sign: partnerSign, score });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close">✕</button>
        <h2 className="modal-title">
          <Heart size={28} />
          Compatibility Checker
        </h2>
        
        <div className="compatibility-form">
          <label>Partner's Birth Date</label>
          <input
            type="date"
            value={partnerDate}
            onChange={(e) => setPartnerDate(e.target.value)}
            className="compatibility-input"
          />
          <button onClick={handleCheck} className="check-btn">Check Compatibility</button>
        </div>

        {compatibility && (
          <div className="compatibility-result">
            <div className="compat-header">
              <span className="sign-icon">{mySign}</span>
              <Flame className="flame-icon" size={32} />
              <span className="sign-icon">{compatibility.sign}</span>
            </div>
            <div className={`compat-score ${compatibility.score >= 75 ? 'high' : compatibility.score >= 50 ? 'medium' : 'low'}`}>
              <div className="score-value">{compatibility.score}%</div>
              <div className="score-label">Compatibility</div>
            </div>
            <p className="compat-message">
              {compatibility.score >= 80 && "🎯 Perfect Match! You two are destined for each other!"}
              {compatibility.score >= 60 && compatibility.score < 80 && "💑 Good Connection! There's great potential here!"}
              {compatibility.score >= 40 && compatibility.score < 60 && "⚖️ Balanced Match! Communication is key!"}
              {compatibility.score < 40 && "🌙 Challenge Accepted! Opposites can attract!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompatibilityChecker;