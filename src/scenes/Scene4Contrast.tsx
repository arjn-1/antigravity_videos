import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const Scene4Contrast: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const reveal = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 99,
            background: 'rgba(239, 68, 68, 0.16)',
            border: '1.5px solid rgba(239, 68, 68, 0.5)',
            color: '#FCA5A5',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Common Misconception
        </div>
      </div>

      <div style={{ position: 'absolute', top: 320, left: 70, right: 70, textAlign: 'center' }}>
        <h2 style={{ fontSize: 62, fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
          MYTH VS REALITY
        </h2>

        {/* Side-by-side or stacked contrast card */}
        <div style={{ marginTop: 60, display: 'flex', flexDirection: 'column', gap: 24, opacity: reveal }}>
          <div
            style={{
              padding: '28px 32px',
              borderRadius: 20,
              background: 'rgba(69, 10, 10, 0.5)',
              border: '2px solid #EF4444',
              textAlign: 'left',
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, color: '#F87171' }}>COMMON ASSUMPTION</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF', marginTop: 6 }}>
              "Surface metrics define system health"
            </div>
          </div>

          <div
            style={{
              padding: '28px 32px',
              borderRadius: 20,
              background: 'rgba(6, 78, 59, 0.5)',
              border: '2px solid #10B981',
              textAlign: 'left',
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, color: '#34D399' }}>ACTUAL REALITY</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF', marginTop: 6 }}>
              "Underlying fundamentals govern long-term behavior"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
