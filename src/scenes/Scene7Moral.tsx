import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { StickCharacter } from '../components/StickCharacter';

export const Scene7Moral: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titlePop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 170 } });
  const pulse = 1 + Math.sin(frame * 0.14) * 0.025;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Friendly interaction: Akbar placing royal hand / bowing appreciation */}
      <div style={{ position: 'absolute', left: 430, top: 800 }}>
        <StickCharacter
          type="akbar"
          emotion="happy"
          facing="left"
          scale={1.15}
        />
      </div>

      <div style={{ position: 'absolute', left: 210, top: 820 }}>
        <StickCharacter
          type="birbal"
          emotion="happy"
          armPosition="folded"
          facing="right"
          scale={1.15}
        />
      </div>

      {/* Grand Moral Banner */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          textAlign: 'center',
          transform: `scale(${interpolate(titlePop, [0, 1], [0.82, 1]) * pulse})`,
          opacity: titlePop,
        }}
      >
        <div
          style={{
            padding: '36px 36px',
            borderRadius: 28,
            background: 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)',
            border: '3.5px solid #FACC15',
            boxShadow: '0 24px 64px rgba(250, 204, 21, 0.4), 0 0 32px rgba(234, 179, 8, 0.25)',
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: '#FEF08A',
              textTransform: 'uppercase',
            }}
          >
            Moral of the Story
          </div>

          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: '#FFFFFF',
              fontFamily: 'Inter Tight, Inter, sans-serif',
              lineHeight: 1.15,
              marginTop: 16,
              letterSpacing: '-0.01em',
            }}
          >
            HONESTY IS GREATER THAN
            <span style={{ color: '#FACC15', display: 'block', marginTop: 6 }}>
              PERFECTION.
            </span>
          </div>

          <div
            style={{
              marginTop: 24,
              display: 'inline-block',
              padding: '12px 30px',
              borderRadius: 99,
              background: 'rgba(250, 204, 21, 0.16)',
              border: '1.5px solid #FACC15',
              color: '#FDE047',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Follow for more Akbar & Birbal tales
          </div>
        </div>
      </div>
    </div>
  );
};
