/**
 * Línea de tiempo horizontal animada con los hitos anunciados por Google
 * el 25 de agosto de 2025. Ideal para retención visual y claridad.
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

export const EscenaTimeline: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const hitos = escena.hitos ?? [];

  const progresoBarra = interpolate(
    frame,
    [10, Math.max(durationInFrames - 40, 30)],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 20%, #152236 0%, #090c12 72%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '90px 100px 190px 100px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: '#38BDF8',
          marginBottom: 14,
        }}
      >
        {escena.capitulo}
      </div>
      <h2
        style={{
          margin: '0 0 80px 0',
          fontSize: 64,
          fontWeight: 900,
          letterSpacing: '-0.025em',
        }}
      >
        {escena.titulo}
      </h2>

      {/* Pista horizontal con puntos iluminándose progresivamente */}
      <div style={{ position: 'relative', width: '100%' }}>
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            right: 24,
            height: 6,
            backgroundColor: 'rgba(148, 163, 184, 0.25)',
            borderRadius: 4,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            width: `calc((100% - 48px) * ${progresoBarra / 100})`,
            height: 6,
            background: 'linear-gradient(90deg, #38BDF8 0%, #FACC15 100%)',
            borderRadius: 4,
          }}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.max(hitos.length, 1)}, 1fr)`,
            gap: 28,
            position: 'relative',
          }}
        >
          {hitos.map((h, i) => {
            const retardo = i * 48 + 8;
            const entrada = spring({
              frame: Math.max(frame - retardo, 0),
              fps,
              config: { damping: 15, stiffness: 110 },
            });
            const colorPunto = h.activo ? '#FACC15' : '#38BDF8';
            return (
              <div
                key={h.fecha}
                style={{
                  opacity: interpolate(entrada, [0, 1], [0.18, 1]),
                  transform: `translateY(${interpolate(entrada, [0, 1], [18, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    backgroundColor: '#0b1019',
                    border: `5px solid ${colorPunto}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    fontWeight: 900,
                    color: colorPunto,
                    marginBottom: 26,
                    boxShadow: h.activo
                      ? '0 0 28px rgba(250,204,21,0.45)'
                      : '0 0 18px rgba(56,189,248,0.28)',
                  }}
                >
                  {i + 1}
                </div>
                <div
                  style={{
                    padding: '24px 24px 28px 24px',
                    borderRadius: 14,
                    backgroundColor: 'rgba(15, 23, 42, 0.82)',
                    borderTop: `4px solid ${colorPunto}`,
                    borderRight: '1px solid rgba(255,255,255,0.08)',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    borderLeft: '1px solid rgba(255,255,255,0.08)',
                    minHeight: 220,
                  }}
                >
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 900,
                      color: colorPunto,
                      marginBottom: 10,
                    }}
                  >
                    {h.fecha}
                  </div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: '#F8FAFC',
                      lineHeight: 1.2,
                      marginBottom: 12,
                    }}
                  >
                    {h.titulo}
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      lineHeight: 1.38,
                      color: '#CBD5E1',
                    }}
                  >
                    {h.detalle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
