import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import timing from '../narration_timing.json';

interface SubtitleItem {
  scene: string;
  start: number;
  end: number;
  text: string;
}

const HIGHLIGHT_WORDS = ['GOLD', 'NEVER LIED', 'HONESTY', 'BE HONEST', 'EMPEROR AKBAR', 'BIRBAL'];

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
    config: { damping: 15, stiffness: 210, mass: 0.6 },
  });

  const fadeOut = interpolate(
    t,
    [Math.max(active.start, active.end - 0.15), active.end],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Render text with highlighted golden words
  const renderHighlightedText = (raw: string) => {
    // Regex pattern matching any highlighted keywords
    const regex = new RegExp(`(${HIGHLIGHT_WORDS.join('|')})`, 'gi');
    const parts = raw.split(regex);

    return parts.map((part, i) => {
      const isHighlight = HIGHLIGHT_WORDS.some((hw) => hw.toLowerCase() === part.toLowerCase());
      if (isHighlight) {
        return (
          <span
            key={i}
            style={{
              color: '#FACC15', // Vibrant golden yellow
              fontWeight: 900,
              textShadow: '0 0 16px rgba(250, 204, 21, 0.6), 0 2px 4px #000000',
            }}
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: 350, // safe area above UI overlays
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 60,
        opacity: fadeOut,
        transform: `translateY(${interpolate(pop, [0, 1], [12, 0])}px) scale(${interpolate(pop, [0, 1], [0.96, 1])})`,
      }}
    >
      <div
        style={{
          background: 'rgba(7, 3, 13, 0.90)',
          border: '2px solid rgba(250, 204, 21, 0.6)',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.8), 0 0 24px rgba(234, 179, 8, 0.25)',
          borderRadius: 20,
          padding: '18px 32px',
          maxWidth: 960,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            color: '#FFFFFF',
            fontSize: 42,
            fontWeight: 800,
            lineHeight: 1.3,
            fontFamily: 'Inter, system-ui, sans-serif',
            textShadow: '0 3px 6px rgba(0, 0, 0, 0.95)',
            letterSpacing: '-0.01em',
          }}
        >
          {renderHighlightedText(active.text)}
        </span>
      </div>
    </div>
  );
};
