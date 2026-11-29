import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

const PILLARS = [
  { title: 'INPUT', desc: 'Raw Signals & Ingestion', color: '#38BDF8' },
  { title: 'PROCESSING', desc: 'Logic, Rules & Flow', color: '#F59E0B' },
  { title: 'OUTPUT', desc: 'Realized Impact', color: '#10B981' },
];

export const Scene3CoreMechanism: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 99,
            background: 'rgba(245, 158, 11, 0.16)',
            border: '1.5px solid rgba(245, 158, 11, 0.5)',
            color: '#FDE68A',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          Core Architecture
        </div>
      </div>

      <div style={{ position: 'absolute', top: 280, left: 70, right: 70, textAlign: 'center' }}>
        <h2 style={{ fontSize: 62, fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
          THE 3 KEY PILLARS
        </h2>
      </div>

      <div style={{ position: 'absolute', top: 440, left: 80, right: 80, display: 'flex', flexDirection: 'column', gap: 30 }}>
        {PILLARS.map((pillar, idx) => {
          const delay = idx * 25;
          const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateRight: 'clamp' });
          const cardY = interpolate(frame, [delay, delay + 20], [40, 0], { extrapolateRight: 'clamp' });

          return (
            <div
              key={pillar.title}
              style={{
                opacity: cardOpacity,
                transform: `translateY(${cardY}px)`,
                padding: '30px 34px',
                borderRadius: 20,
                background: 'rgba(15, 23, 42, 0.88)',
                border: `2px solid ${pillar.color}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 36, fontWeight: 900, color: pillar.color }}>{pillar.title}</div>
                <div style={{ fontSize: 22, fontWeight: 600, color: '#94A3B8', marginTop: 4 }}>{pillar.desc}</div>
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>0{idx + 1}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
