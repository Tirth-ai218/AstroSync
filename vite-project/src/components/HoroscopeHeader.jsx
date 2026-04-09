import React from 'react';

const HoroscopeHeader = ({ horoscope }) => (
  <div className="horoscope-header">
    <span className="zodiac-emoji">{horoscope.emoji}</span>
    <h1 className="horoscope-name">{horoscope.name}</h1>
    <p className="zodiac-name">{horoscope.sign}</p>
    <p style={{color: '#666', marginTop: '5px'}}>Age: {horoscope.age} years</p>
  </div>
);

export default HoroscopeHeader;