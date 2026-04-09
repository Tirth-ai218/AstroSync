import React from 'react';
import { Share2, Download } from 'lucide-react';

const ActionButtons = ({ onReset, onShare, onDownload }) => (
  <div className="action-buttons">
    <button onClick={onShare} className="action-btn share-btn">
      <Share2 size={20} />
      Share
    </button>
    <button onClick={onDownload} className="action-btn download-btn">
      <Download size={20} />
      Download
    </button>
    <button onClick={onReset} className="action-btn back-btn">
      Generate New
    </button>
  </div>
);

export default ActionButtons;