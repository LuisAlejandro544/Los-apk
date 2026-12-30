/**
 * Escena editorial moderna con ícono 3D flotante estilo documental de YouTube.
 * Sustituye muros planos de texto por composición visual con profundidad,
 * aura luminosa, cifra de impacto y puntos escalonados.
 */
import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { Escena } from '../types';

export const EscenaIcono3D: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cfg = escena.icono3d;
  const acento = cfg?.acento ?? '#38BDF8';

  // Entrada elástica del ícono 3D + flotación orgánica continua
  const entradaIcono = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 125, mass: 0.9 },
  });
  const flotaY = Math.sin(frame / 18) * 10;
  const rotacionZ = Math.sin(frame / 28) * 2.4;

  // Entrada de texto
  const entradaTexto = spring({
    frame: Math.max(frame - 6, 0),
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 27% 46%, ${acento}2b 0%, #0b111c 44%, #05070c 100%)`,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Cuadrícula sutil de fondo */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          opacity: 0.55,
        }}
      />

      {/* Distintivo de capítulo superior */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 72,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          borderLeft: `4px solid ${acento}`,
          padding: '9px 20px',
          borderRadius: '0 8px 8px 0',
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: acento,
          }}
        >
          {escena.capitulo}
        </span>
      </div>

      {/* Contenido en 2 columnas: Ícono 3D grande a la izquierda + narrativa a la derecha */}
      <AbsoluteFill
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '96px 86px 150px 86px',
          gap: 64,
        }}
      >
        {/* Columna izquierda: Ícono 3D + cifra de impacto opcional */}
        <div
          style={{
            flex: '0 0 600px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            transform: `translateY(${interpolate(entradaIcono, [0, 1], [48, 0]) + flotaY}px) scale(${interpolate(entradaIcono, [0, 1], [0.76, 1])}) rotate(${rotacionZ}deg)`,
          }}
        >
          {/* Halo de luz */}
          <div
            style={{
              position: 'absolute',
              width: 470,
              height: 470,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${acento}55 0%, transparent 70%)`,
              filter: 'blur(36px)',
            }}
          />
          <div
            style={{
              width: 470,
              height: 470,
              borderRadius: 42,
              overflow: 'hidden',
              boxShadow: `0 32px 90px rgba(0,0,0,0.75), 0 0 0 2px ${acento}55`,
              position: 'relative',
              backgroundColor: '#0b101b',
            }}
          >
            <Img
              src={staticFile(cfg?.archivo ?? 'arte/icono_3d_candado.jpg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {cfg?.cifra ? (
            <div
              style={{
                position: 'absolute',
                bottom: -22,
                right: 26,
                backgroundColor: acento,
                color: '#070b14',
                padding: '12px 26px',
                borderRadius: 14,
                boxShadow: '0 14px 36px rgba(0,0,0,0.65)',
                transform: 'rotate(-3deg)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 42, fontWeight: 900, lineHeight: 1 }}>
                {cfg.cifra}
              </span>
              {cfg.etiqueta_cifra ? (
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginTop: 4,
                  }}
                >
                  {cfg.etiqueta_cifra}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Columna derecha: Titular fuerte y puntos clave */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            opacity: entradaTexto,
            transform: `translateX(${interpolate(entradaTexto, [0, 1], [36, 0])}px)`,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              color: '#F8FAFC',
              textShadow: '0 8px 30px rgba(0,0,0,0.6)',
            }}
          >
            {escena.titulo}
          </h2>

          {escena.subtitulo ? (
            <p
              style={{
                margin: '18px 0 0 0',
                fontSize: 28,
                fontWeight: 500,
                color: '#CBD5E1',
                lineHeight: 1.35,
              }}
            >
              {escena.subtitulo}
            </p>
          ) : null}

          {escena.puntos && escena.puntos.length > 0 ? (
            <div
              style={{
                marginTop: 34,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              {escena.puntos.map((punto, i) => {
                const pSpring = spring({
                  frame: Math.max(frame - (18 + i * 16), 0),
                  fps,
                  config: { damping: 14, stiffness: 130 },
                });
                return (
                  <div
                    key={punto}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 18,
                      backgroundColor: 'rgba(15, 23, 42, 0.78)',
                      border: `1px solid ${acento}44`,
                      borderLeft: `5px solid ${acento}`,
                      padding: '16px 24px',
                      borderRadius: '0 12px 12px 0',
                      opacity: pSpring,
                      transform: `translateX(${interpolate(pSpring, [0, 1], [28, 0])}px)`,
                    }}
                  >
                    <span
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: '50%',
                        backgroundColor: acento,
                        color: '#060a12',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: 16,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: 26,
                        fontWeight: 600,
                        color: '#F1F5F9',
                        lineHeight: 1.25,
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
    </AbsoluteFill>
  );
};
