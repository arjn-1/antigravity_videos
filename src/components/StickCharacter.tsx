import React from 'react';

export type CharacterType = 'akbar' | 'birbal' | 'courtier';
export type EmotionType = 'neutral' | 'amazed' | 'confident' | 'guilty' | 'scratch_head' | 'happy' | 'thoughtful';

interface StickCharacterProps {
  type: CharacterType;
  emotion?: EmotionType;
  scale?: number;
  facing?: 'left' | 'right';
  armPosition?: 'neutral' | 'holding_seed' | 'hands_raised' | 'scratching_head' | 'folded';
  color?: string;
  style?: React.CSSProperties;
}

export const StickCharacter: React.FC<StickCharacterProps> = ({
  type,
  emotion = 'neutral',
  scale = 1,
  facing = 'right',
  armPosition = 'neutral',
  color = '#FFFFFF',
  style,
}) => {
  const isAkbar = type === 'akbar';
  const isBirbal = type === 'birbal';

  // Flip horizontally if facing left
  const flip = facing === 'left' ? -1 : 1;

  return (
    <svg
      width={180 * scale}
      height={320 * scale}
      viewBox="0 0 180 320"
      style={{
        transform: `scaleX(${flip})`,
        overflow: 'visible',
        filter: 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.45))',
        ...style,
      }}
    >
      <defs>
        <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="1" />
          <stop offset="60%" stopColor="#EAB308" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#CA8A04" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* --- HEADWEAR --- */}
      {isAkbar && (
        <g id="akbar-crown">
          {/* Royal Mughal Crown */}
          <polygon
            points="90,16 64,48 78,44 90,30 102,44 116,48"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="16" r="4" fill="#EF4444" />
          <circle cx="64" cy="48" r="3.5" fill="#3B82F6" />
          <circle cx="116" cy="48" r="3.5" fill="#3B82F6" />
          {/* Royal feather plume */}
          <path d="M90 16 Q94 2 104 6" fill="none" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {isBirbal && (
        <g id="birbal-turban">
          {/* Traditional Indian Scholar Turban */}
          <ellipse cx="90" cy="48" rx="34" ry="22" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
          <path d="M62 48 Q90 32 118 48 Q90 62 62 48 Z" fill="#FB923C" />
          <circle cx="90" cy="40" r="5" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        </g>
      )}

      {!isAkbar && !isBirbal && (
        <g id="courtier-cap">
          {/* Simple courtier cap */}
          <ellipse cx="90" cy="52" rx="28" ry="14" fill="#64748B" stroke="#334155" strokeWidth="3" />
          <circle cx="90" cy="42" r="4" fill="#94A3B8" />
        </g>
      )}

      {/* --- HEAD --- */}
      <circle
        cx="90"
        cy="72"
        r="28"
        fill="#0F172A"
        stroke={color}
        strokeWidth="5"
      />

      {/* --- FACIAL EXPRESSIONS --- */}
      {/* Eyes */}
      {emotion === 'amazed' && (
        <g>
          <circle cx="82" cy="68" r="4.5" fill="#F8FAFC" />
          <circle cx="102" cy="68" r="4.5" fill="#F8FAFC" />
          <circle cx="83" cy="68" r="2" fill="#0F172A" />
          <circle cx="103" cy="68" r="2" fill="#0F172A" />
          {/* Raised eyebrows */}
          <path d="M76 60 Q82 56 88 60" fill="none" stroke={color} strokeWidth="2.5" />
          <path d="M96 60 Q102 56 108 60" fill="none" stroke={color} strokeWidth="2.5" />
          {/* Open mouth */}
          <ellipse cx="92" cy="82" rx="5" ry="7" fill={color} />
        </g>
      )}

      {emotion === 'guilty' && (
        <g>
          {/* Looking away / downward eyes */}
          <ellipse cx="80" cy="72" rx="3.5" ry="4.5" fill="#F8FAFC" />
          <ellipse cx="98" cy="72" rx="3.5" ry="4.5" fill="#F8FAFC" />
          <circle cx="79" cy="74" r="2" fill="#0F172A" />
          <circle cx="97" cy="74" r="2" fill="#0F172A" />
          {/* Angled guilty eyebrows */}
          <line x1="76" y1="62" x2="86" y2="65" stroke={color} strokeWidth="2.5" />
          <line x1="96" y1="65" x2="106" y2="62" stroke={color} strokeWidth="2.5" />
          {/* Nervous mouth */}
          <path d="M84 84 Q90 80 98 84" fill="none" stroke={color} strokeWidth="2.5" />
          {/* Sweat drop */}
          <path d="M112 60 Q116 66 114 70 A3 3 0 0 1 110 70 Q108 66 112 60 Z" fill="#38BDF8" />
        </g>
      )}

      {emotion === 'confident' && (
        <g>
          {/* Calm intelligent smile */}
          <circle cx="84" cy="68" r="3" fill="#F8FAFC" />
          <circle cx="102" cy="68" r="3" fill="#F8FAFC" />
          <path d="M82 82 Q92 90 102 82" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {emotion === 'thoughtful' && (
        <g>
          {/* Looking up in reflection */}
          <circle cx="84" cy="65" r="3.5" fill="#F8FAFC" />
          <circle cx="102" cy="65" r="3.5" fill="#F8FAFC" />
          <circle cx="84" cy="63" r="1.8" fill="#0F172A" />
          <circle cx="102" cy="63" r="1.8" fill="#0F172A" />
          <path d="M84 82 Q92 80 100 82" fill="none" stroke={color} strokeWidth="2.5" />
        </g>
      )}

      {emotion === 'scratch_head' && (
        <g>
          <ellipse cx="82" cy="70" rx="3.5" ry="4" fill="#F8FAFC" />
          <ellipse cx="100" cy="70" rx="3.5" ry="4" fill="#F8FAFC" />
          <circle cx="84" cy="70" r="1.8" fill="#0F172A" />
          <circle cx="102" cy="70" r="1.8" fill="#0F172A" />
          <path d="M84 84 Q92 82 98 86" fill="none" stroke={color} strokeWidth="2.5" />
        </g>
      )}

      {(emotion === 'neutral' || emotion === 'happy') && (
        <g>
          <circle cx="84" cy="68" r="3" fill="#F8FAFC" />
          <circle cx="102" cy="68" r="3" fill="#F8FAFC" />
          <path
            d={emotion === 'happy' ? "M82 80 Q92 92 102 80" : "M84 82 L100 82"}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Akbar's signature royal moustache */}
      {isAkbar && (
        <path
          d="M74 80 Q90 76 90 79 Q90 76 106 80 Q98 86 90 81 Q82 86 74 80 Z"
          fill="#FACC15"
          stroke="#0F172A"
          strokeWidth="1.5"
        />
      )}

      {/* --- BODY (SPINE / ROBE) --- */}
      {isAkbar ? (
        // Akbar's Royal Robe
        <g id="akbar-body">
          <polygon
            points="90,100 60,240 120,240"
            fill="#B91C1C"
            stroke="#FACC15"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="90" y1="100" x2="90" y2="240" stroke="#FACC15" strokeWidth="4" />
          {/* Royal Sash */}
          <path d="M68 150 Q90 170 112 150" fill="none" stroke="#FACC15" strokeWidth="5" />
        </g>
      ) : isBirbal ? (
        // Birbal's Elegant Kurta
        <g id="birbal-body">
          <polygon
            points="90,100 68,230 112,230"
            fill="#C2410C"
            stroke="#FB923C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="90" y1="100" x2="90" y2="230" stroke="#FDBA74" strokeWidth="3" />
        </g>
      ) : (
        // Courtier stick spine
        <line x1="90" y1="100" x2="90" y2="220" stroke={color} strokeWidth="5" strokeLinecap="round" />
      )}

      {/* --- ARMS --- */}
      {armPosition === 'holding_seed' && (
        <g id="arms-holding-seed">
          {/* Left arm bent to chest */}
          <path d="M90 120 L70 150 L85 160" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          {/* Right arm extended forward offering seed */}
          <path d="M90 120 L125 130 L155 125" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          {/* Glowing Golden Seed in hand */}
          <circle cx="158" cy="122" r="14" fill="url(#goldGlow)" />
          <ellipse cx="158" cy="122" rx="7" ry="10" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}

      {armPosition === 'scratching_head' && (
        <g id="arms-scratching">
          {/* Left arm down */}
          <path d="M90 120 L65 170 L70 200" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          {/* Right arm reaching up to head */}
          <path d="M90 120 L125 100 L115 55" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {armPosition === 'hands_raised' && (
        <g id="arms-hands-raised">
          <path d="M90 120 L60 95 L50 65" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <path d="M90 120 L120 95 L130 65" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {armPosition === 'folded' && (
        <g id="arms-folded">
          <path d="M90 120 L72 150 L108 150 L90 120" fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}

      {armPosition === 'neutral' && (
        <g id="arms-neutral">
          <path d="M90 120 L65 170 L60 210" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <path d="M90 120 L115 170 L120 210" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {/* --- LEGS --- */}
      {isAkbar ? (
        // Feet beneath robe
        <g id="akbar-feet">
          <line x1="75" y1="240" x2="70" y2="280" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          <line x1="105" y1="240" x2="110" y2="280" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="66" cy="282" rx="9" ry="5" fill="#FACC15" />
          <ellipse cx="114" cy="282" rx="9" ry="5" fill="#FACC15" />
        </g>
      ) : isBirbal ? (
        <g id="birbal-legs">
          <line x1="80" y1="230" x2="75" y2="295" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <line x1="100" y1="230" x2="105" y2="295" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="71" cy="297" rx="8" ry="4" fill="#FDBA74" />
          <ellipse cx="109" cy="297" rx="8" ry="4" fill="#FDBA74" />
        </g>
      ) : (
        <g id="courtier-legs">
          <line x1="90" y1="220" x2="70" y2="300" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="220" x2="110" y2="300" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <circle cx="68" cy="304" r="5" fill={color} />
          <circle cx="112" cy="304" r="5" fill={color} />
        </g>
      )}
    </svg>
  );
};
