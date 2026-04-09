import React from 'react';
import { Star, Trash2 } from 'lucide-react';

const Favorites = ({ favorites, onSelect, onRemove, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button onClick={onClose} className="modal-close">✕</button>
        <h2 className="modal-title">
          <Star size={28} />
          Favorite Readings
        </h2>
        
        <div className="favorites-list">
          {favorites.length === 0 ? (
            <p className="empty-favorites">No favorites yet. Add your first one!</p>
          ) : (
            favorites.map((fav, idx) => (
              <div key={idx} className="favorite-card">
                <div className="fav-info" onClick={() => onSelect(fav)}>
                  <span className="fav-emoji">⭐</span>
                  <div>
                    <div className="fav-name">{fav.name}</div>
                    <div className="fav-sign">{fav.sign}</div>
                  </div>
                </div>
                <button 
                  onClick={() => onRemove(idx)}
                  className="remove-btn"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Favorites;