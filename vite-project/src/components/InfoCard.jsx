import React from 'react';

const InfoCard = ({ title, value }) => (
  <div className="info-card">
    <div className="info-title">{title}</div>
    <div className="info-value">{value}</div>
  </div>
);

export default InfoCard;