/**
 * Muro editorial animado con reacciones reales de la comunidad, expertos
 * y peticiones cuando Google anunció la verificación en agosto de 2025.
 */
import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { Escena } from '../types';

export const EscenaReaccionMuro: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const citas = escena.citas ?? [];

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 20% 20%, #30131a 0%, #090b10 70%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '64px 96px 175px 96px',
      }}
    >
      <div
        style={{
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: '#FB7185',
          marginBottom: 10,
        }}
      >
        {escena.capitulo}
      </div>
      <h2
        style={{
          margin: '0 0 38px 0',
          fontSize: 58,
          fontWeight: 900,
          letterSpacing: '-0.025em',
        }}
      >
        {escena.titulo}
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
        }}
      >
        {citas.map((c, idx) => {
          const entrada = spring({
            frame: Math.max(frame - Math.round(c.inicio_seg * fps), 0),
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          const inclinacion = idx % 2 === 0 ? -0.7 : 0.7;

          return (
            <div
              key={`${c.autor}-${idx}`}
              style={{
                backgroundColor: 'rgba(15, 20, 30, 0.90)',
                borderLeft: `6px solid ${c.acento}`,
                borderTop: '1px solid rgba(255,255,255,0.1)',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12,
                padding: '26px 30px',
                boxShadow: '0 18px 44px rgba(0,0,0,0.45)',
                opacity: entrada,
                transform: `translateY(${interpolate(entrada, [0, 1], [32, 0])}px) rotate(${inclinacion}deg) scale(${interpolate(entrada, [0, 1], [0.95, 1])})`,
              }}
            >
              <p
                style={{
                  margin: '0 0 18px 0',
                  fontSize: 29,
                  lineHeight: 1.32,
                  fontWeight: 700,
                  color: '#F8FAFC',
                }}
              >
                “{c.frase}”
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: c.acento,
                    display: 'inline-block',
                  }}
                />
                <span style={{ fontSize: 21, fontWeight: 800, color: c.acento }}>
                  {c.autor}
                </span>
                <span style={{ fontSize: 19, color: '#94A3B8' }}>· {c.rol}</span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
