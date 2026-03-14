// src/components/MockBanner.js
// Shows a small notice when the app is running with mock data
import React, { useState } from 'react';

export default function MockBanner() {
  const [dismissed, setDismissed] = useState(false);
  const isMock = process.env.REACT_APP_USE_MOCK === 'true';
  if (!isMock || dismissed) return null;

  return (
    <div style={{
      background:     'linear-gradient(90deg, rgba(245,166,35,0.12), rgba(245,166,35,0.06))',
      borderBottom:   '1px solid rgba(245,166,35,0.3)',
      padding:        '8px 24px',
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'space-between',
      fontSize:       12,
      color:          '#f5c842',
      letterSpacing:  '0.02em'
    }}>
      <span>
        🟡 <strong>MOCK MODE</strong> — Running with demo data.
        Real AI responses will appear after Member C connects the backend.
      </span>
      <button
        onClick={() => setDismissed(true)}
        style={{
          background: 'none', border: 'none', color: '#f5c842',
          cursor: 'pointer', fontSize: 16, padding: '0 4px'
        }}
      >✕</button>
    </div>
  );
}
