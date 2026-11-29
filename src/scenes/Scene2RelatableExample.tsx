import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const Scene2RelatableExample: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const count = Math.round(interpolate(frame, [10, durationInFrames - 20], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 99,
            background: 'rgba(16, 185, 129, 0.16)',
            border: '1.5px solid rgba(16, 185, 129, 0.5)',
            color: '#6EE7B7',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Everyday Relatable Example
        </div>
      </div>

      <div style={{ position: 'absolute', top: 320, left: 70, right: 70, textAlign: 'center' }}>
        <h2 style={{ fontSize: 64, fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
          OBSERVABLE SYSTEM
        </h2>

        {/* Counter Display */}
        <div
          style={{
            marginTop: 60,
            padding: '40px 30px',
            borderRadius: 24,
            background: 'rgba(15, 23, 42, 0.9)',
            border: '2px solid #10B981',
            boxShadow: '0 20px 50px rgba(16, 185, 129, 0.25)',
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 700, color: '#94A3B8', letterSpacing: '0.1em' }}>
            ACCUMULATED VALUE
          </div>
          <div style={{ fontSize: 110, fontWeight: 900, color: '#34D399', marginTop: 10 }}>
            {count}%
          </div>
        </div>
      </div>
    </div>
  );
};
