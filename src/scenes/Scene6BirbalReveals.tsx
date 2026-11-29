import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { StickCharacter } from '../components/StickCharacter';

export const Scene6BirbalReveals: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const glowPulse = 1 + Math.sin(frame * 0.15) * 0.12;
  const akbarSmile = frame > 45 ? 'happy' : 'thoughtful';

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Wisdom Golden Aura around Birbal */}
      <div
        style={{
          position: 'absolute',
          left: 100,
          top: 760,
          width: 320,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(250, 204, 21, 0.45) 0%, rgba(202, 138, 4, 0.15) 60%, transparent 80%)',
          filter: 'blur(20px)',
          transform: `scale(${glowPulse})`,
        }}
      />

      {/* Birbal explaining the lesson */}
      <div style={{ position: 'absolute', left: 160, top: 840 }}>
        <StickCharacter
          type="birbal"
          emotion="happy"
          armPosition="hands_raised"
          facing="right"
          scale={1.22}
        />
      </div>

      {/* Akbar nodding and smiling in genuine approval */}
      <div style={{ position: 'absolute', left: 450, top: 780 }}>
        <StickCharacter
          type="akbar"
          emotion={akbarSmile}
          facing="left"
          scale={1.22}
        />
      </div>

      {/* Courtiers relieved and nodding */}
      <div style={{ position: 'absolute', left: 790, top: 880 }}>
        <StickCharacter
          type="courtier"
          emotion="happy"
          facing="left"
          scale={0.96}
        />
      </div>

      {/* Floating Wisdom Banner */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 80,
          right: 80,
          padding: '24px 32px',
          borderRadius: 24,
          background: 'rgba(15, 23, 42, 0.9)',
          border: '2.5px solid #FACC15',
          boxShadow: '0 16px 48px rgba(250, 204, 21, 0.35)',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>
          "THE SEEDS WERE ONLY A TEST"
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: '#FEF08A', marginTop: 8 }}>
          Honesty begins when we admit the truth.
        </div>
      </div>
    </div>
  );
};
