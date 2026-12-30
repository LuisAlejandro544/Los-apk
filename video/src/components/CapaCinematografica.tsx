/**
 * Superposición global muy sutil de viñeta y grano editorial para quitar
 * la sensación plana/estéril y unificar el look de documental en YouTube.
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const CapaCinematografica: React.FC = () => {
  const frame = useCurrentFrame();
  // Variación determinista suave del grano por frame (sin aleatoriedad inestable)
  const seed = (frame % 6) + 1;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 50 }}>
      {/* Viñeta editorial en bordes */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(0,0,0,0.42) 100%)',
        }}
      />
      {/* Grano fino SVG determinista */}
      <svg width="100%" height="100%" style={{ opacity: 0.04, mixBlendMode: 'overlay' }}>
        <filter id={`grano-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            seed={seed}
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grano-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
