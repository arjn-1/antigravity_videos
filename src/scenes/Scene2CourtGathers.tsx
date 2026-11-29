import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { StickCharacter } from '../components/StickCharacter';

export const Scene2CourtGathers: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  // Camera slow pan & zoom into the courtroom
  const camScale = interpolate(frame, [0, durationInFrames], [0.98, 1.05]);
  const camX = interpolate(frame, [0, durationInFrames], [-20, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate(${camX}px, 0) scale(${camScale})`,
      }}
    >
      {/* Scene Header Badge */}
      <div style={{ position: 'absolute', top: 155, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '10px 28px',
            borderRadius: 99,
            background: 'rgba(234, 179, 8, 0.16)',
            border: '2px solid #FACC15',
            color: '#FEF08A',
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          Imperial Court of Delhi
        </div>
      </div>

      {/* Akbar sitting majestically on the throne */}
      <div style={{ position: 'absolute', left: 450, top: 780 }}>
        <StickCharacter
          type="akbar"
          emotion="neutral"
          facing="left"
          scale={1.22}
        />
      </div>

      {/* Birbal standing confidently before him */}
      <div style={{ position: 'absolute', left: 180, top: 860 }}>
        <StickCharacter
          type="birbal"
          emotion="confident"
          armPosition="folded"
          facing="right"
          scale={1.15}
        />
      </div>

      {/* Background Courtiers observing */}
      <div style={{ position: 'absolute', left: 780, top: 900, opacity: 0.9 }}>
        <StickCharacter
          type="courtier"
          emotion="neutral"
          facing="left"
          scale={0.95}
        />
      </div>
      <div style={{ position: 'absolute', left: 880, top: 880, opacity: 0.85 }}>
        <StickCharacter
          type="courtier"
          emotion="neutral"
          facing="left"
          scale={0.92}
        />
      </div>
    </div>
  );
};
