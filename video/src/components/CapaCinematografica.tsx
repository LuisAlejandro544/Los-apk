/**
 * Viñeta editorial sutil para unificar el look de documental en YouTube.
 * Sin grano SVG animado (feTurbulence) para mantener el texto nítido,
 * acelerar el renderizado y reducir drásticamente el peso del MP4 en H.264.
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';

export const CapaCinematografica: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 50 }}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.40) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
