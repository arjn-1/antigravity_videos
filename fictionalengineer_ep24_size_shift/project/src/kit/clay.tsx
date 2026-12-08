// Style 62 Claymation, adapted from animation-styles/src/styles/3d/clay-and-lidar.ts (draw62):
// lumpy plasticine that "boils" (the surface is re-sculpted every 3 frames), fingerprint ridges
// pressed into the height map, wrap-lit soft shading with a waxy sheen and a soft contact shadow,
// and motion stepped like stop-motion. The repo renders this in a software 3D rasteriser; here the
// same ingredients (boil displacement, bump-mapped fingerprints, key + sheen lighting) run as an SVG
// lighting filter so the characters can act.
import React from "react";
import { full } from "./common";

const clayFilter = (id: string, seed: number, disp: number, blur: number, region: object, shadow = true, fp = 0.12) => (
  <filter id={id} {...region} colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency={0.016} numOctaves={2} seed={seed} result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale={disp} xChannelSelector="R" yChannelSelector="G" result="lump" />
    <feGaussianBlur in="lump" stdDeviation={blur} result="round" />
    <feTurbulence type="turbulence" baseFrequency="0.09 0.12" numOctaves={2} seed={seed + 40} result="fp" />
    <feColorMatrix in="fp" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="fpa" />
    <feComposite in="round" in2="fpa" operator="arithmetic" k1={0} k2={1} k3={fp} k4={0} result="hm" />
    <feDiffuseLighting in="hm" surfaceScale={10} diffuseConstant={1} lightingColor="#fff4e6" result="diff">
      <feDistantLight azimuth={235} elevation={46} />
    </feDiffuseLighting>
    <feSpecularLighting in="hm" surfaceScale={10} specularConstant={0.5} specularExponent={14} lightingColor="#ffffff" result="spec">
      <feDistantLight azimuth={235} elevation={46} />
    </feSpecularLighting>
    <feComposite in="lump" in2="diff" operator="arithmetic" k1={1.22} k2={0.1} k3={0} k4={0} result="lit" />
    <feComposite in="spec" in2="lump" operator="in" result="specIn" />
    <feComposite in="lit" in2="specIn" operator="arithmetic" k1={0} k2={1} k3={0.5} k4={0} result="sh" />
    <feComposite in="sh" in2="lump" operator="in" result="obj" />
    {shadow ? <feDropShadow in="obj" dx={12} dy={16} stdDeviation={9} floodColor="#2a1a0c" floodOpacity={0.42} /> : null}
  </filter>
);
const obj = { x: "-20%", y: "-20%", width: "140%", height: "140%" };

// Boil: a new seed every 3 frames, cycling like a stop-motion replacement set.
export const ClayDefs: React.FC<{ f: number }> = ({ f }) => {
  const s = (Math.floor(f / 3) % 3) * 17 + 3;
  return (
    <>
      {clayFilter("clay-s", s, 4, 3, obj)}
      {clayFilter("clay-m", s + 1, 7, 6, obj)}
      {clayFilter("clay-l", s + 2, 10, 10, obj)}
      {clayFilter("clay-bg", s + 4, 14, 16, full, false, 0.08)}
      {clayFilter("clay-bgS", s + 5, 12, 14, full, true, 0.08)}
      <filter id="clay-shadow" {...full}><feGaussianBlur stdDeviation={14} /></filter>
      <linearGradient id="clay-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fc4e8" />
        <stop offset="0.7" stopColor="#cfe6ee" />
        <stop offset="1" stopColor="#f2e8cc" />
      </linearGradient>
      <radialGradient id="clay-vig" cx="0.5" cy="0.45" r="0.8">
        <stop offset="0.55" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#1a1008" stopOpacity={0.5} />
      </radialGradient>
    </>
  );
};
// Stop-motion clock: animate on twos, boil on threes.
export const twos = (f: number) => Math.floor(f / 2) * 2;
