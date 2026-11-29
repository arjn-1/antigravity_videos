import React from 'react';
import { CourtBackground } from './CourtBackground';
import { StickCharacter } from './StickCharacter';

export const Thumbnail: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: '#070B14' }}>
      <CourtBackground glowColor="#FACC15" showThrone={true} />

      {/* Series Badge */}
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '14px 38px',
            borderRadius: 99,
            background: 'rgba(250, 204, 21, 0.2)',
            border: '2.5px solid #FACC15',
            color: '#FEF08A',
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          Akbar & Birbal Tales
        </div>
      </div>

      {/* Main Punchy Title */}
      <div style={{ position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 106,
            fontWeight: 900,
            lineHeight: 1.05,
            color: '#FFFFFF',
            fontFamily: 'Inter Tight, Inter, sans-serif',
            letterSpacing: '-0.02em',
            margin: 0,
            textShadow: '0 10px 40px rgba(0,0,0,0.9), 0 0 30px rgba(250, 204, 21, 0.5)',
          }}
        >
          A FIELD OF
          <span style={{ color: '#FACC15', display: 'block' }}>GOLD</span>
        </h1>

        <div
          style={{
            marginTop: 36,
            display: 'inline-block',
            padding: '16px 40px',
            borderRadius: 20,
            background: '#EAB308',
            color: '#0F172A',
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: '0.04em',
            boxShadow: '0 16px 48px rgba(234, 179, 8, 0.45)',
          }}
        >
          BIRBAL'S CLEVER TEST
        </div>
      </div>

      {/* Central Birbal & Akbar confrontation */}
      <div style={{ position: 'absolute', left: 160, top: 920 }}>
        <StickCharacter
          type="birbal"
          emotion="confident"
          armPosition="holding_seed"
          facing="right"
          scale={1.35}
        />
      </div>

      <div style={{ position: 'absolute', left: 520, top: 860 }}>
        <StickCharacter
          type="akbar"
          emotion="amazed"
          facing="left"
          scale={1.38}
        />
      </div>
    </div>
  );
};
