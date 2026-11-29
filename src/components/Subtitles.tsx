import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import timing from '../narration_timing.json';

interface SubtitleItem {
  start: number;
  end: number;
  text: string;
}

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const subs = timing.subtitles as SubtitleItem[];
  const active = subs.find((s) => t >= s.start && t <= s.end);
  if (!active) return null;

  const startFrame = Math.round(active.start * fps);
  const localFrame = Math.max(0, frame - startFrame);
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.6 },
  });

  const fadeOut = interpolate(
    t,
    [Math.max(active.start, active.end - 0.15), active.end],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        right: 72,
        bottom: 360,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
        opacity: fadeOut,
        transform: `translateY(${interpolate(pop, [0, 1], [14, 0])}px) scale(${interpolate(pop, [0, 1], [0.96, 1])})`,
      }}
    >
      <div
        style={{
          background: 'rgba(10, 14, 23, 0.90)',
          border: '2px solid rgba(59, 130, 246, 0.5)',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.7)',
          borderRadius: 18,
          padding: '16px 30px',
          maxWidth: 920,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            color: '#F8FAFC',
            fontSize: 40,
            fontWeight: 800,
            lineHeight: 1.28,
            letterSpacing: '-0.01em',
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
