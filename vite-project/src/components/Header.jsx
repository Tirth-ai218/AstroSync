import React from 'react';
import { Sparkles } from 'lucide-react';

const Header = () => (
  <div className="header">
    <div className="logo">
      <Sparkles size={48} />
      <h1 className="title">Futuristics</h1>
    </div>
    <p className="subtitle">Discover Your Cosmic Blueprint</p>
  </div>
);

export default Header;