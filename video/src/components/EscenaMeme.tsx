/**
 * Escena cómica estilo meme de YouTube: entrada con rebote y leve temblor de cámara,
 * textos superiores/inferiores con contorno negro clásico y sello inclinado.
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

  // Rebote de impacto inicial + zoom suave continuo para mantener dinamismo
  const pop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 165, mass: 0.7 },
  });
  const zoomLento = interpolate(
    frame,
    [0, Math.max(durationInFrames, 1)],
    [1.0, 1.09],
    { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' }
  );

  // Micro temblor cómico en los primeros 10 frames (efecto vine boom)
  const shakeEnv = interpolate(frame, [0, 12], [1, 0], {
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(frame * 2.8) * 14 * shakeEnv;
  const shakeY = Math.cos(frame * 3.4) * 10 * shakeEnv;

  const colorSello = m?.color_sello ?? '#FACC15';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05070c',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Imagen meme a pantalla completa con sacudida y acercamiento */}
      <AbsoluteFill
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${interpolate(pop, [0, 1], [1.18, 1]) * zoomLento})`,
        }}
      >
        <Img
          src={staticFile(m?.archivo ?? 'memes/meme_todo_bien_fuego.jpg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>

      {/* Viñeta oscura en bordes para que el texto de meme resalte brutalmente */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.08) 28%, rgba(0,0,0,0.08) 64%, rgba(0,0,0,0.82) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Sello estilo sticker inclinado */}
      {m?.sello ? (
        <div
          style={{
            position: 'absolute',
            top: 40,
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
            top: 42,
            left: 72,
            right: m?.sello ? 290 : 72,
            textAlign: 'left',
            transform: `translateY(${interpolate(pop, [0, 1], [-26, 0])}px)`,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.08,
              textTransform: 'uppercase',
              color: '#FFFFFF',
              WebkitTextStroke: '2.5px #000000',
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
            bottom: 168,
            left: 84,
            right: 84,
            textAlign: 'center',
            transform: `scale(${interpolate(pop, [0, 1], [0.82, 1])})`,
          }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: 46,
              fontWeight: 900,
              textTransform: 'uppercase',
              color: '#FACC15',
              WebkitTextStroke: '2px #000000',
              textShadow: '0 6px 22px rgba(0,0,0,0.98)',
              letterSpacing: '0.01em',
              backgroundColor: 'rgba(0,0,0,0.52)',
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
