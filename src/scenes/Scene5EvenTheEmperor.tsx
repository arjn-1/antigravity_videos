import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { StickCharacter } from '../components/StickCharacter';

export const Scene5EvenTheEmperor: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  // Dramatic camera push-in close-up directly toward Akbar
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.35], { extrapolateRight: 'clamp' });
  const handLower = interpolate(frame, [25, 65], [0, 45], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `scale(${zoom}) translateY(40px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Dramatic Title */}
      <div style={{ position: 'absolute', top: 160, textAlign: 'center' }}>
        <div
          style={{
            padding: '10px 32px',
            borderRadius: 99,
            background: 'rgba(239, 68, 68, 0.25)',
            border: '2px solid #EF4444',
            fontSize: 28,
            fontWeight: 800,
            color: '#FECACA',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Even The Emperor...
        </div>
      </div>

      {/* Akbar looking guilty/thoughtful on his throne */}
      <div style={{ position: 'absolute', top: 760, left: 340 }}>
        <StickCharacter
          type="akbar"
          emotion="thoughtful"
          facing="right"
          scale={1.45}
          style={{ transform: `translateY(${handLower * 0.2}px)` }}
        />
      </div>

      {/* Akbar's conscience thought bubble */}
      <div
        style={{
          position: 'absolute',
          top: 420,
          right: 180,
          padding: '24px 34px',
          borderRadius: 24,
          background: 'rgba(15, 23, 42, 0.92)',
          border: '2px solid #FACC15',
          boxShadow: '0 16px 40px rgba(0,0,0,0.8)',
          textAlign: 'center',
          maxWidth: 380,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 800, color: '#FEF08A' }}>
          "Have I never told a single lie?"
        </div>
        <div style={{ fontSize: 20, fontWeight: 600, color: '#FCA5A5', marginTop: 8 }}>
          Guilty Reflection
        </div>
      </div>
    </div>
  );
};
