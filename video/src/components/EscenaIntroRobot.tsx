/**
 * Apertura cinematográfica con la ilustración del robot verde encadenado.
 * Aplica acercamiento lento (push-in), flash inicial sutil y subrayado animado
 * con @remotion/rough-notation.
 */
import React from 'react';
import { Underline } from '@remotion/rough-notation';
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

export const EscenaIntroRobot: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const escala = interpolate(frame, [0, Math.max(durationInFrames, 1)], [1.02, 1.14], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: 'clamp',
  });

  const golpeTitulo = spring({
    frame: Math.max(frame - 6, 0),
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.8 },
  });

  const flash = interpolate(frame, [0, 7], [0.55, 0], {
    extrapolateRight: 'clamp',
  });

  const progresoSubrayado = interpolate(frame, [28, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070a', overflow: 'hidden' }}>
      {/* Arte 16:9 del robot encadenado */}
      <Img
        src={staticFile(escena.imagen_fondo ?? 'arte/robot_encadenado.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${escala})`,
          transformOrigin: '50% 52%',
        }}
      />

      {/* Degradado dramático lateral/inferior para que el texto golpee fuerte */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(5,7,10,0.68) 0%, rgba(5,7,10,0.12) 45%, rgba(5,7,10,0.88) 100%)',
        }}
      />

      {/* Flash de impacto muy breve */}
      <AbsoluteFill
        style={{
          backgroundColor: '#F97316',
          opacity: flash,
          mixBlendMode: 'screen',
        }}
      />

      {/* Titular editorial superior */}
      <div
        style={{
          position: 'absolute',
          top: 66,
          left: 96,
          right: 96,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          transform: `translateY(${interpolate(golpeTitulo, [0, 1], [-24, 0])}px)`,
          opacity: golpeTitulo,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#F97316',
            marginBottom: 14,
            textShadow: '0 2px 12px rgba(0,0,0,0.9)',
          }}
        >
          {escena.capitulo}
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 76,
            fontWeight: 900,
            lineHeight: 1.04,
            color: '#F8FAFC',
            letterSpacing: '-0.03em',
            maxWidth: 1180,
            textShadow: '0 8px 28px rgba(0,0,0,0.92)',
          }}
        >
          <Underline color="#FACC15" strokeWidth={7} progress={progresoSubrayado}>
            {escena.titulo}
          </Underline>
        </h1>
        {escena.subtitulo ? (
          <p
            style={{
              margin: '18px 0 0 0',
              fontSize: 30,
              fontWeight: 500,
              color: '#CBD5E1',
              textShadow: '0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            {escena.subtitulo}
          </p>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
