import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { StickCharacter } from '../components/StickCharacter';

export const Scene4TheSilence: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  // Subtle nervous camera vibration / hesitation drift
  const jitter = Math.sin(frame * 0.45) * 2.5;

  // Courtiers backing away slowly
  const retreatX = interpolate(frame, [15, durationInFrames], [0, 40], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateX(${jitter}px)` }}>
      {/* Humorous Suspense Header */}
      <div style={{ position: 'absolute', top: 155, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '10px 32px',
            borderRadius: 99,
            background: 'rgba(239, 68, 68, 0.2)',
            border: '2px solid #EF4444',
            color: '#FCA5A5',
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Dead Silence in the Court...
        </div>
      </div>

      {/* Birbal waiting with a quiet smirk */}
      <div style={{ position: 'absolute', left: 130, top: 880 }}>
        <StickCharacter
          type="birbal"
          emotion="confident"
          armPosition="folded"
          facing="right"
          scale={1.15}
        />
      </div>

      {/* Courtier 1 on throne: Akbar frozen with hand scratching chin/turban */}
      <div style={{ position: 'absolute', left: 450, top: 780 }}>
        <StickCharacter
          type="akbar"
          emotion="scratch_head"
          armPosition="scratching_head"
          facing="left"
          scale={1.22}
        />
      </div>

      {/* Courtier 2: Looking guilty with sweat drops */}
      <div style={{ position: 'absolute', left: 740 + retreatX, top: 880 }}>
        <StickCharacter
          type="courtier"
          emotion="guilty"
          facing="left"
          scale={1.02}
        />
      </div>

      {/* Courtier 3: Hiding behind courtier 2 */}
      <div style={{ position: 'absolute', left: 860 + retreatX * 1.4, top: 870, opacity: 0.88 }}>
        <StickCharacter
          type="courtier"
          emotion="guilty"
          facing="left"
          scale={0.92}
        />
      </div>

      {/* Humorous Question Marks popping above heads */}
      <div style={{ position: 'absolute', top: 720, left: 510, fontSize: 48, fontWeight: 900, color: '#FACC15' }}>
        ?
      </div>
      <div style={{ position: 'absolute', top: 780, left: 790, fontSize: 44, fontWeight: 900, color: '#EF4444' }}>
        ...
      </div>
    </div>
  );
};
