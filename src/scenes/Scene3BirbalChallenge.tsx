import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { StickCharacter } from '../components/StickCharacter';

export const Scene3BirbalChallenge: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Birbal steps up offering the seed pouch
  const pouchPop = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 13, stiffness: 170 } });

  // Imaginary Golden Tree thought bubble emerges around frame 90 (~3s in)
  const bubblePop = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 14, stiffness: 150 } });

  const treeSparkle = 1 + Math.sin(frame * 0.22) * 0.1;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center' }}>
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: '#FACC15',
            fontFamily: 'Inter Tight, Inter, sans-serif',
            letterSpacing: '0.02em',
            textShadow: '0 0 24px rgba(234, 179, 8, 0.6)',
          }}
        >
          THE MAGICAL SEEDS
        </div>
      </div>

      {/* Birbal holding pouch with seed */}
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 860,
          transform: `scale(${interpolate(pouchPop, [0, 1], [0.92, 1.1])})`,
        }}
      >
        <StickCharacter
          type="birbal"
          emotion="confident"
          armPosition="holding_seed"
          facing="right"
          scale={1.22}
        />
      </div>

      {/* Akbar watching with keen curiosity */}
      <div style={{ position: 'absolute', left: 450, top: 780 }}>
        <StickCharacter
          type="akbar"
          emotion="amazed"
          facing="left"
          scale={1.22}
        />
      </div>

      {/* Excited Courtier */}
      <div style={{ position: 'absolute', left: 800, top: 880 }}>
        <StickCharacter
          type="courtier"
          emotion="amazed"
          armPosition="hands_raised"
          facing="left"
          scale={0.96}
        />
      </div>

      {/* Imaginary Golden Tree growing inside a thought bubble */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          right: 90,
          width: 440,
          height: 380,
          opacity: bubblePop,
          transform: `scale(${bubblePop})`,
        }}
      >
        <svg width="440" height="380" viewBox="0 0 440 380">
          <defs>
            <radialGradient id="treeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#FACC15" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#EAB308" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Cloud Thought Bubble */}
          <ellipse cx="220" cy="180" rx="190" ry="150" fill="#0F172A" stroke="#FACC15" strokeWidth="4" />
          <circle cx="120" cy="330" r="16" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <circle cx="80" cy="360" r="10" fill="#0F172A" stroke="#FACC15" strokeWidth="2.5" />

          {/* Golden Tree Trunk & Golden Coins/Foliage */}
          <g transform={`scale(${treeSparkle})`} style={{ transformOrigin: '220px 220px' }}>
            <path d="M 210 280 Q 215 210 180 160 Q 210 180 220 120 Q 230 180 260 160 Q 225 210 230 280 Z" fill="#92400E" stroke="#CA8A04" strokeWidth="3" />
            {/* Glowing Golden Leaf Clusters */}
            <circle cx="220" cy="110" r="45" fill="url(#treeGlow)" stroke="#FACC15" strokeWidth="3" />
            <circle cx="160" cy="150" r="35" fill="url(#treeGlow)" stroke="#FACC15" strokeWidth="3" />
            <circle cx="280" cy="150" r="35" fill="url(#treeGlow)" stroke="#FACC15" strokeWidth="3" />
            {/* Gold coins hanging */}
            <circle cx="190" cy="130" r="12" fill="#FACC15" stroke="#713F12" strokeWidth="2" />
            <circle cx="250" cy="130" r="12" fill="#FACC15" stroke="#713F12" strokeWidth="2" />
            <circle cx="220" cy="165" r="12" fill="#FACC15" stroke="#713F12" strokeWidth="2" />
            <text x="220" y="55" textAnchor="middle" fill="#FEF08A" fontSize="24" fontWeight="800">
              PURE GOLD!
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
