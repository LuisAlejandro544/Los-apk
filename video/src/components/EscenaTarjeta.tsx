/**
 * Componente modular que renderiza la capa visual de cada escena del documental.
 * Aplica movimiento sutil (paneo/escala) y cambia la paleta según el tipo de escena.
 */
import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Escena, EstiloVisual } from '../types';

const PALETAS: Record<EstiloVisual, { fondo: string; acento: string; borde: string }> = {
  gancho: {
    fondo: 'radial-gradient(circle at 20% 20%, #2b1a18 0%, #0d1117 65%)',
    acento: '#F97316',
    borde: 'rgba(249, 115, 22, 0.35)',
  },
  capitulo: {
    fondo: 'radial-gradient(circle at 80% 15%, #162436 0%, #0b0f17 70%)',
    acento: '#38BDF8',
    borde: 'rgba(56, 189, 248, 0.32)',
  },
  dato: {
    fondo: 'radial-gradient(circle at 25% 75%, #132a24 0%, #0b1015 68%)',
    acento: '#34D399',
    borde: 'rgba(52, 211, 153, 0.32)',
  },
  alerta: {
    fondo: 'radial-gradient(circle at 70% 30%, #34161e 0%, #0c0d12 70%)',
    acento: '#FB7185',
    borde: 'rgba(251, 113, 133, 0.35)',
  },
  cierre: {
    fondo: 'radial-gradient(circle at 50% 40%, #1c1f30 0%, #090b10 72%)',
    acento: '#FACC15',
    borde: 'rgba(250, 204, 21, 0.35)',
  },
};

interface EscenaTarjetaProps {
  escena: Escena;
  indice: number;
  total: number;
}

export const EscenaTarjeta: React.FC<EscenaTarjetaProps> = ({ escena, indice, total }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const paleta = PALETAS[escena.estilo] ?? PALETAS.capitulo;

  const entrada = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.9 },
  });

  // Movimiento continuo suave para que el encuadre nunca parezca estático.
  const escalaFondo = interpolate(frame, [0, Math.max(durationInFrames, 1)], [1, 1.06], {
    extrapolateRight: 'clamp',
  });
  const progresoLinea = interpolate(frame, [0, Math.max(durationInFrames, 1)], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: '#090b10',
        overflow: 'hidden',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Fondo animado con sutil escala tipo documental */}
      <AbsoluteFill
        style={{
          background: paleta.fondo,
          transform: `scale(${escalaFondo})`,
        }}
      />

      {/* Cuadrícula editorial sutil */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          opacity: 0.55,
        }}
      />

      {/* Barra superior de progreso del capítulo */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 6,
          width: `${progresoLinea}%`,
          backgroundColor: paleta.acento,
        }}
      />

      {/* Contenido central */}
      <div
        style={{
          position: 'relative',
          padding: '96px 120px 220px 120px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          height: '100%',
          transform: `translateY(${interpolate(entrada, [0, 1], [36, 0])}px)`,
          opacity: interpolate(entrada, [0, 1], [0, 1]),
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 28,
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: paleta.acento,
            }}
          >
            {escena.capitulo}
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: 'rgba(226, 232, 240, 0.55)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {String(indice + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 78,
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-0.025em',
            maxWidth: 1480,
          }}
        >
          {escena.titulo}
        </h1>

        {escena.subtitulo ? (
          <p
            style={{
              margin: '26px 0 0 0',
              fontSize: 34,
              lineHeight: 1.38,
              color: '#CBD5E1',
              maxWidth: 1320,
              fontWeight: 400,
            }}
          >
            {escena.subtitulo}
          </p>
        ) : null}

        {escena.puntos && escena.puntos.length > 0 ? (
          <div
            style={{
              marginTop: 44,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              maxWidth: 1340,
            }}
          >
            {escena.puntos.map((punto, i) => {
              const retraso = i * 10;
              const op = interpolate(frame, [retraso, retraso + 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const x = interpolate(frame, [retraso, retraso + 14], [-18, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={punto}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                    padding: '18px 26px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(15, 23, 42, 0.72)',
                    borderLeft: `5px solid ${paleta.acento}`,
                    borderTop: `1px solid ${paleta.borde}`,
                    borderRight: `1px solid ${paleta.borde}`,
                    borderBottom: `1px solid ${paleta.borde}`,
                    opacity: op,
                    transform: `translateX(${x}px)`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 28,
                      lineHeight: 1.35,
                      color: '#E2E8F0',
                      fontWeight: 500,
                    }}
                  >
                    {punto}
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
