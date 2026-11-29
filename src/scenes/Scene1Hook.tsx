import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Scene1Hook: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [0.96, 1.1], { extrapolateRight: 'clamp' });
  const titlePop = spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 13, stiffness: 180 } });

  return (
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${camScale})` }}>
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 99,
            background: 'rgba(59, 130, 246, 0.16)',
            border: '1.5px solid rgba(59, 130, 246, 0.5)',
            color: '#93C5FD',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Curiosity Hook
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 280,
          left: 60,
          right: 60,
          textAlign: 'center',
          transform: `scale(${interpolate(titlePop, [0, 1], [0.85, 1])})`,
          opacity: titlePop,
        }}
      >
        <div style={{ fontSize: 94, fontWeight: 900, lineHeight: 1.05, color: '#F8FAFC', letterSpacing: '-0.02em' }}>
          HOW DOES IT
          <span style={{ color: '#38BDF8', display: 'block' }}>REALLY WORK?</span>
        </div>

        <div style={{ marginTop: 50, display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              padding: '16px 36px',
              borderRadius: 16,
              background: 'rgba(15, 23, 42, 0.85)',
              border: '2px solid #38BDF8',
              fontSize: 34,
              fontWeight: 800,
              color: '#E0F2FE',
            }}
          >
            The Inside Mechanism
          </div>
        </div>
      </div>
    </div>
  );
};
