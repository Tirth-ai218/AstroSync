import React from 'react';
import { Info, X } from 'lucide-react';

const traitsData = {
  Aries: { traits: ['Courageous', 'Determined', 'Confident', 'Passionate'], weakness: ['Impatient', 'Hot-headed', 'Reckless'] },
  Taurus: { traits: ['Reliable', 'Practical', 'Stable', 'Loyal'], weakness: ['Stubborn', 'Possessive', 'Materialistic'] },
  Gemini: { traits: ['Adaptable', 'Outgoing', 'Intelligent', 'Curious'], weakness: ['Inconsistent', 'Nervous', 'Indecisive'] },
  Cancer: { traits: ['Intuitive', 'Loyal', 'Protective', 'Nurturing'], weakness: ['Moody', 'Clingy', 'Insecure'] },
  Leo: { traits: ['Generous', 'Confident', 'Creative', 'Warm-hearted'], weakness: ['Arrogant', 'Stubborn', 'Self-centered'] },
  Virgo: { traits: ['Analytical', 'Practical', 'Dependable', 'Detail-oriented'], weakness: ['Critical', 'Overthinking', 'Perfectionist'] },
  Libra: { traits: ['Diplomatic', 'Fair', 'Social', 'Artistic'], weakness: ['Indecisive', 'Avoids confrontation', 'Superficial'] },
  Scorpio: { traits: ['Mysterious', 'Powerful', 'Loyal', 'Passionate'], weakness: ['Jealous', 'Secretive', 'Vengeful'] },
  Sagittarius: { traits: ['Optimistic', 'Adventurous', 'Honest', 'Enthusiastic'], weakness: ['Impatient', 'Irresponsible', 'Tactless'] },
  Capricorn: { traits: ['Ambitious', 'Responsible', 'Disciplined', 'Practical'], weakness: ['Pessimistic', 'Cold', 'Condescending'] },
  Aquarius: { traits: ['Original', 'Intellectual', 'Independent', 'Humanitarian'], weakness: ['Aloof', 'Detached', 'Unpredictable'] },
  Pisces: { traits: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle'], weakness: ['Overly trusting', 'Escapist', 'Overly emotional'] }
};

const ZodiacTraits = ({ sign, onClose }) => {
  const data = traitsData[sign];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close">✕</button>
        <h2 className="modal-title">
          <Info size={28} />
          {sign} Traits
        </h2>
        
        <div className="traits-section">
          <h3 className="traits-heading">Strengths</h3>
          <div className="traits-list">
            {data.traits.map((trait, idx) => (
              <span key={idx} className="trait-badge strength">✓ {trait}</span>
            ))}
          </div>
        </div>

        <div className="traits-section">
          <h3 className="traits-heading">Weaknesses</h3>
          <div className="traits-list">
            {data.weakness.map((weak, idx) => (
              <span key={idx} className="trait-badge weakness">⚠ {weak}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZodiacTraits;