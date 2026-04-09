import React from 'react';
import InfoCard from './InfoCard';

const InfoGrid = ({ horoscope }) => (
  <div className="info-grid">
    <InfoCard title="Father's Name" value={horoscope.fatherName} />
    <InfoCard title="Birth Date" value={new Date(horoscope.birthDate).toLocaleDateString()} />
    <InfoCard title="Birth Time" value={horoscope.birthTime} />
    <InfoCard title="Birth Place" value={horoscope.birthPlace} />
    <InfoCard title="Element" value={horoscope.element} />
    <InfoCard title="Ruling Planet" value={horoscope.planet} />
    <InfoCard title="Lucky Numbers" value={horoscope.lucky} />
    <InfoCard title="Lucky Color" value={horoscope.color} />
  </div>
);

export default InfoGrid;