import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface AtmosphereProps {
  accentColor?: string;
  progress: number;
}

export const Atmosphere: React.FC<AtmosphereProps> = ({
  accentColor = '#3B82F6',
  progress,
}) => {
  const frame = useCurrentFrame();
  const gridOffsetY = (frame * 0.45) % 80;
  const spotX = 540 + Math.sin(frame * 0.03) * 90;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Background Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 34%, #111827 0%, #0B101B 58%, #05080F 100%)',
        }}
      />

      {/* Volumetric Glow */}
      <div
        style={{
          position: 'absolute',
          left: spotX - 480,
          top: -180,
          width: 960,
          height: 1180,
          background: `radial-gradient(ellipse at 50% 35%, ${accentColor}25 0%, ${accentColor}08 45%, transparent 70%)`,
          filter: 'blur(20px)',
        }}
      />

      {/* 2.5D Perspective Grid */}
      <div
        style={{
          position: 'absolute',
          inset: -120,
          opacity: 0.16,
          transform: 'perspective(900px) rotateX(18deg)',
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.22) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.22) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          backgroundPosition: `0px ${gridOffsetY}px`,
        }}
      />

      {/* Top Safe-area Progress Indicator */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 84,
          right: 84,
          height: 6,
          borderRadius: 99,
          background: 'rgba(148, 163, 184, 0.2)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            background: `linear-gradient(90deg, #3B82F6, ${accentColor})`,
            borderRadius: 99,
          }}
        />
      </div>
    </div>
  );
};
