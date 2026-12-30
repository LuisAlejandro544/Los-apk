/**
 * Escena cómica estilo YouTube con plantillas REALES y duración óptima:
 * - Muestra el meme completo con rebote, temblor y sello solo durante `duracion_meme_seg` (default 4.2 s).
 * - Luego corta automáticamente a una tarjeta editorial oscura con el remate/dato clave
 *   para no estirar la misma imagen 11–15 segundos y mantener la retención.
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
  const colorSello = m?.color_sello ?? '#FACC15';
  const ruta = m?.archivo ?? 'memes/meme_todo_bien_fuego.jpg';
  const limiteMemeFrames = Math.round((m?.duracion_meme_seg ?? 4.2) * fps);
  const enRemateEditorial = frame >= limiteMemeFrames && Boolean(m?.titulo_remate);

  if (enRemateEditorial) {
    const fRel = frame - limiteMemeFrames;
    const enter = spring({ frame: fRel, fps, config: { damping: 14, stiffness: 135 } });
    const bgRuta = m?.captura_apoyo ?? ruta;
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#070a10',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          overflow: 'hidden',
        }}
      >
        <AbsoluteFill style={{ transform: 'scale(1.08)', opacity: 0.22 }}>
          <Img
            src={staticFile(bgRuta)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(12px) grayscale(40%)' }}
          />
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 45%, rgba(15,23,42,0.72) 0%, rgba(5,7,12,0.96) 80%)',
          }}
        />
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: '70px 140px 175px 140px',
            textAlign: 'center',
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [26, 0])}px)`,
          }}
        >
          {m?.dato_clave ? (
            <div
              style={{
                display: 'inline-block',
                backgroundColor: colorSello,
                color: '#090d16',
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '8px 24px',
                borderRadius: 10,
                marginBottom: 24,
              }}
            >
              {m.dato_clave}
            </div>
          ) : null}
          <h2
            style={{
              margin: 0,
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.08,
              color: '#F8FAFC',
              letterSpacing: '-0.025em',
              maxWidth: 1320,
            }}
          >
            {m?.titulo_remate}
          </h2>
          {m?.subtitulo_remate ? (
            <p
              style={{
                margin: '22px 0 0 0',
                fontSize: 30,
                fontWeight: 500,
                color: '#CBD5E1',
                maxWidth: 1120,
                lineHeight: 1.35,
              }}
            >
              {m.subtitulo_remate}
            </p>
          ) : null}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  const pop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 165, mass: 0.7 },
  });
  const zoomLento = interpolate(
    frame,
    [0, Math.max(Math.min(durationInFrames, limiteMemeFrames), 1)],
    [1.0, 1.06],
    { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' }
  );
  const shakeEnv = interpolate(frame, [0, 12], [1, 0], { extrapolateRight: 'clamp' });
  const shakeX = Math.sin(frame * 2.8) * 14 * shakeEnv;
  const shakeY = Math.cos(frame * 3.4) * 10 * shakeEnv;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05070c',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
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

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.0) 22%, rgba(0,0,0,0.0) 70%, rgba(0,0,0,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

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
