import React from 'react';
import { Sun } from 'lucide-react';

const CosmicReading = ({ horoscope }) => (
  <div className="prediction-section">
    <h3 className="prediction-title">
      <Sun size={24} />
      Your Cosmic Reading
    </h3>
    <p className="prediction-text">
      As a {horoscope.sign}, you are blessed with the {horoscope.element} element, 
      giving you a dynamic and passionate nature. Your ruling planet {horoscope.planet} 
      influences your path with wisdom and guidance. The stars align in your favor, 
      bringing opportunities for growth, success, and fulfillment. Your lucky numbers 
      {horoscope.lucky} and color {horoscope.color} will enhance your journey. 
      Trust in the cosmic energies and embrace your destiny with confidence!
    </p>
  </div>
);

export default CosmicReading;