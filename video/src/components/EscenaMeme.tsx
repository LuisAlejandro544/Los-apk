/**
 * Escena cómica estilo meme de YouTube con plantillas REALES:
 * - Fondo desenfocado oscuro del mismo meme para llenar 16:9 sin recortar el meme real.
 * - Entrada con rebote, micro temblor estilo vine boom, textos clásicos con contorno negro y sello.
 */
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { Escena } from '../types';

export const EscenaMeme: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const m = escena.meme;

  const pop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 165, mass: 0.7 },
  });

  const zoomLento = interpolate(
    frame,
    [0, Math.max(durationInFrames, 1)],
    [1.0, 1.07],
    { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' }
  );

  // Micro temblor cómico en los primeros 12 frames (impacto meme real)
  const shakeEnv = interpolate(frame, [0, 12], [1, 0], {
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(frame * 2.8) * 14 * shakeEnv;
  const shakeY = Math.cos(frame * 3.4) * 10 * shakeEnv;

  const colorSello = m?.color_sello ?? '#FACC15';
  const ruta = m?.archivo ?? 'memes/meme_todo_bien_fuego.jpg';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05070c',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Fondo desenfocado para llenar 16:9 sin recortar la plantilla real */}
      <AbsoluteFill style={{ transform: 'scale(1.12)' }}>
        <Img
          src={staticFile(ruta)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(28px) brightness(0.32) saturate(1.1)',
          }}
        />
      </AbsoluteFill>

      {/* Meme real completo, centrado y nítido con rebote + sacudida */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 120,
          paddingBottom: 215,
          paddingLeft: 90,
          paddingRight: 90,
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${interpolate(pop, [0, 1], [1.14, 1]) * zoomLento})`,
        }}
      >
        <Img
          src={staticFile(ruta)}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            borderRadius: 14,
            boxShadow: '0 24px 64px rgba(0,0,0,0.75)',
            border: '3px solid rgba(255,255,255,0.16)',
          }}
        />
      </AbsoluteFill>

      {/* Viñeta sutil para legibilidad */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.0) 22%, rgba(0,0,0,0.0) 70%, rgba(0,0,0,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Sello estilo sticker inclinado */}
      {m?.sello ? (
        <div
          style={{
            position: 'absolute',
            top: 38,
            right: 52,
            backgroundColor: colorSello,
            color: '#090d16',
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '10px 22px',
            borderRadius: 10,
            transform: `rotate(6deg) scale(${interpolate(pop, [0, 1], [0.5, 1])})`,
            boxShadow: '0 10px 26px rgba(0,0,0,0.65)',
            border: '3px solid #090d16',
          }}
        >
          {m.sello}
        </div>
      ) : null}

      {/* Texto superior clásico de meme */}
      {m?.texto_arriba ? (
        <div
          style={{
            position: 'absolute',
            top: 36,
            left: 72,
            right: m?.sello ? 310 : 72,
            textAlign: 'left',
            transform: `translateY(${interpolate(pop, [0, 1], [-24, 0])}px)`,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 44,
              fontWeight: 900,
              lineHeight: 1.08,
              textTransform: 'uppercase',
              color: '#FFFFFF',
              WebkitTextStroke: '2.2px #000000',
              textShadow: '0 6px 20px rgba(0,0,0,0.95)',
              letterSpacing: '-0.01em',
            }}
          >
            {m.texto_arriba}
          </p>
        </div>
      ) : null}

      {/* Texto inferior sobre los subtítulos */}
      {m?.texto_abajo ? (
        <div
          style={{
            position: 'absolute',
            bottom: 148,
            left: 84,
            right: 84,
            textAlign: 'center',
            transform: `scale(${interpolate(pop, [0, 1], [0.84, 1])})`,
          }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: 40,
              fontWeight: 900,
              textTransform: 'uppercase',
              color: '#FACC15',
              WebkitTextStroke: '1.8px #000000',
              textShadow: '0 6px 22px rgba(0,0,0,0.98)',
              letterSpacing: '0.01em',
              backgroundColor: 'rgba(0,0,0,0.58)',
              padding: '8px 24px',
              borderRadius: 12,
            }}
          >
            {m.texto_abajo}
          </span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
