import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const Scene5Resolution: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const ctaPulse = 1 + Math.sin(frame * 0.15) * 0.03;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 99,
            background: 'rgba(56, 189, 248, 0.16)',
            border: '1.5px solid rgba(56, 189, 248, 0.5)',
            color: '#7DD3FC',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Core Takeaway
        </div>
      </div>

      <div style={{ position: 'absolute', top: 320, left: 70, right: 70, textAlign: 'center' }}>
        <h2 style={{ fontSize: 72, fontWeight: 900, color: '#FFFFFF', margin: 0, lineHeight: 1.1 }}>
          MASTER THE
          <span style={{ color: '#38BDF8', display: 'block' }}>FUNDAMENTALS</span>
        </h2>

        {/* CTA Card */}
        <div
          style={{
            marginTop: 90,
            transform: `scale(${ctaPulse})`,
            padding: '36px 32px',
            borderRadius: 24,
            background: 'linear-gradient(135deg, #1E40AF 0%, #0F172A 100%)',
            border: '3px solid #38BDF8',
            boxShadow: '0 24px 60px rgba(56, 189, 248, 0.3)',
          }}
        >
          <div style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>
            FOLLOW FOR MORE
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#93C5FD', marginTop: 8 }}>
            SYSTEM CONCEPTS EXPLAINED
          </div>
        </div>
      </div>
    </div>
  );
};
