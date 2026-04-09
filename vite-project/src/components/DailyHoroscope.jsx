import React, { useState, useEffect } from 'react';
import { Sun, RefreshCw } from 'lucide-react';

const DailyHoroscope = ({ sign }) => {
  const dailyMessages = {
    Aries: [
      "🔥 Today is your day to shine! Take bold action towards your goals.",
      "💪 Your energy is unstoppable. Use it wisely and watch miracles happen.",
      "⭐ Adventure awaits! Step out of your comfort zone.",
      "🎯 Focus on what matters most. Success is within reach!"
    ],
    Taurus: [
      "🌿 Stability is calling. Trust in your decisions today.",
      "💎 Your loyalty will be rewarded. Keep your head down and work.",
      "🌍 Appreciate the little things. Peace is found in simplicity.",
      "🏆 Hard work pays off. Your efforts won't go unnoticed."
    ],
    Gemini: [
      "🗣️ Communication flows naturally today. Speak your truth!",
      "✨ Your curiosity leads to exciting discoveries.",
      "🎪 Social gatherings bring joy. Connect with others.",
      "🧠 Your mind is sharp. This is your time to learn and grow."
    ],
    Cancer: [
      "🏠 Home and family matter today. Nurture those you love.",
      "💕 Emotions are your superpower. Trust your intuition.",
      "🌊 Go with the flow. Life has beautiful surprises.",
      "🕯️ Self-care is essential. Take time to recharge."
    ],
    Leo: [
      "👑 Royalty awaits! Your confidence shines bright today.",
      "🎭 You are the star of your own story. Own it!",
      "💝 Love and admiration surround you.",
      "🔆 Your creativity knows no bounds. Express yourself!"
    ],
    Virgo: [
      "📊 Details matter. Your precision brings success.",
      "🎯 Organization is your strength. Plan ahead wisely.",
      "💼 Work calls for your attention. Give it your best!",
      "🔍 Trust your analytical mind. You'll find the answer."
    ],
    Libra: [
      "⚖️ Balance is key today. Find harmony in all things.",
      "💖 Relationships flourish. Invest in connections.",
      "🎨 Beauty surrounds you. Appreciate the aesthetics.",
      "🕊️ Peace is possible. Choose diplomacy over conflict."
    ],
    Scorpio: [
      "🦂 Your power is magnetic. Use it for good today.",
      "🔮 Intuition is strong. Trust the signs.",
      "💥 Transformation awaits. Embrace the change.",
      "🌙 Deep connections matter. Go beneath the surface."
    ],
    Sagittarius: [
      "🏹 Adventure calls! Expand your horizons today.",
      "🌍 The world is your playground. Explore freely.",
      "✈️ Freedom and truth matter. Don't hold back.",
      "🎯 Your vision is clear. Chase your dreams!"
    ],
    Capricorn: [
      "🏔️ Climb higher! Your ambitions are justified.",
      "👔 Professional success is on the horizon.",
      "⏰ Timing is perfect. Make your move now.",
      "💎 Your efforts build lasting success."
    ],
    Aquarius: [
      "🔬 Innovation awaits. Think outside the box!",
      "🌐 Your ideas are revolutionary. Share them!",
      "💫 The future is yours to create.",
      "🎪 Unique and rare, that's your essence today."
    ],
    Pisces: [
      "🌊 Dreams are real today. Listen to them.",
      "🎨 Your creativity flows effortlessly.",
      "💭 Imagination is your superpower.",
      "✨ Magic happens when you believe. Have faith!"
    ]
  };

  const [message, setMessage] = useState('');

  useEffect(() => {
    generateDaily();
  }, [sign]);

  const generateDaily = () => {
    const messages = dailyMessages[sign] || [];
    const randomIndex = Math.floor(Math.random() * messages.length);
    setMessage(messages[randomIndex]);
  };

  return (
    <div className="daily-horoscope">
      <div className="daily-header">
        <Sun size={24} />
        <h3>Daily Reading for {sign}</h3>
      </div>
      <p className="daily-message">{message}</p>
      <button onClick={generateDaily} className="refresh-btn">
        <RefreshCw size={18} />
        Get Another Reading
      </button>
    </div>
  );
};

export default DailyHoroscope;