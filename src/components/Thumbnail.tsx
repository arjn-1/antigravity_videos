import React from 'react';
import { Atmosphere } from './Atmosphere';

export const Thumbnail: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: '#070B14' }}>
      <Atmosphere accentColor="#3B82F6" progress={0} />

      {/* Series Badge */}
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '14px 34px',
            borderRadius: 99,
            background: 'rgba(59, 130, 246, 0.2)',
            border: '2px solid #3B82F6',
            color: '#93C5FD',
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Visual Explainer
        </div>
      </div>

      {/* Headline */}
      <div style={{ position: 'absolute', top: 320, left: 60, right: 60, textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 108,
            fontWeight: 900,
            lineHeight: 1.05,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            margin: 0,
            textShadow: '0 10px 40px rgba(0,0,0,0.8)',
          }}
        >
          HOW SYSTEMS
          <span style={{ color: '#38BDF8', display: 'block' }}>ACTUALLY WORK</span>
        </h1>

        <div
          style={{
            marginTop: 40,
            display: 'inline-block',
            padding: '18px 42px',
            borderRadius: 20,
            background: '#3B82F6',
            color: '#FFFFFF',
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: '0.02em',
            boxShadow: '0 16px 48px rgba(59, 130, 246, 0.45)',
          }}
        >
          THE COMPLETE BREAKDOWN
        </div>
      </div>
    </div>
  );
};
