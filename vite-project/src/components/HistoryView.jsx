import React from 'react';
const HistoryView = ({ history, onSelect, onClose }) => (
  <div className="history-modal">
    <div className="history-content">
      <h2>Your Previous Readings</h2>
      <button onClick={onClose} className="close-btn">✕</button>
      <div className="history-list">
        {history.length === 0 ? (
          <p className="no-history">No readings yet</p>
        ) : (
          history.map((item, idx) => (
            <div key={idx} className="history-item" onClick={() => onSelect(item)}>
              <span className="history-emoji">{item.emoji}</span>
              <div className="history-info">
                <div className="history-name">{item.name}</div>
                <div className="history-sign">{item.sign}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  </div>
);

export default HistoryView;