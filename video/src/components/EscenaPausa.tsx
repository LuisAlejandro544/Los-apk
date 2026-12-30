/**
 * Efecto de pausa cómica / crítica estilo YouTube:
 * Congela la noticia real de malware dentro de Google Play (CamScanner / Necro.n, +100M descargas),
 * aplica desaturación, barras de pausa, círculo dibujado a mano y el remate pedido.
 */
import React from 'react';
import { Circle } from '@remotion/rough-notation';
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

export const EscenaPausa: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Impacto rápido al entrar (zoom punch)
  const golpe = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.7 },
  });

  const escalaImg = interpolate(golpe, [0, 1], [1.12, 1.03]);
  const shake =
    frame < 8 ? Math.sin(frame * 2.8) * (8 - frame) * 1.4 : 0;

  const progCirculo = interpolate(frame, [16, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const entradaRemate = spring({
    frame: Math.max(frame - 8, 0),
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#09090b',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        transform: `translateX(${shake}px)`,
      }}
    >
      {/* Captura real en blanco y negro de alto contraste (efecto freeze-frame) */}
      <AbsoluteFill
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '74px 180px 180px 180px',
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: 12,
            overflow: 'hidden',
            border: '4px solid rgba(255,255,255,0.22)',
            boxShadow: '0 28px 80px rgba(0,0,0,0.85)',
            transform: `scale(${escalaImg}) rotate(-1.2deg)`,
          }}
        >
          <Img
            src={staticFile(
              escena.captura?.archivo ?? 'capturas/captura_06_malware_play.jpg'
            )}
            style={{
              width: 1120,
              height: 'auto',
              display: 'block',
              filter: 'grayscale(78%) contrast(1.16) brightness(0.86)',
            }}
          />
          {/* Sello rojo de evidencia sobre la captura */}
          <div
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              backgroundColor: 'rgba(220, 38, 38, 0.94)',
              color: '#FFFFFF',
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: '0.1em',
              padding: '8px 18px',
              borderRadius: 6,
              transform: 'rotate(3deg)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
            }}
          >
            {escena.captura?.etiqueta_fuente ? escena.captura.etiqueta_fuente.toUpperCase() : "GOOGLE PLAY"}
          </div>
        </div>
      </AbsoluteFill>

      {/* Líneas sutiles de VHS / pausa */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 6px)',
          pointerEvents: 'none',
        }}
      />

      {/* Indicador clásico de PAUSA arriba a la izquierda */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 56,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          color: '#FFFFFF',
          textShadow: '0 4px 16px rgba(0,0,0,0.9)',
        }}
      >
        <span style={{ display: 'flex', gap: 7 }}>
          <span
            style={{
              width: 10,
              height: 30,
              backgroundColor: '#FACC15',
              display: 'inline-block',
              borderRadius: 2,
            }}
          />
          <span
            style={{
              width: 10,
              height: 30,
              backgroundColor: '#FACC15',
              display: 'inline-block',
              borderRadius: 2,
            }}
          />
        </span>
        <span
          style={{
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: '0.14em',
            fontFamily: 'ui-monospace, monospace',
          }}
        >
          PAUSA
        </span>
      </div>

      {/* Escudo de Play Protect agrietado (animación satírica editorial) */}
      {escena.escudo_agrietado ? (() => {
        const shieldPop = spring({ frame: Math.max(frame - 14, 0), fps, config: { damping: 11, stiffness: 160 } });
        const crackProg = interpolate(frame, [26, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div
            style={{
              position: 'absolute',
              top: 68,
              right: 78,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `rotate(8deg) scale(${interpolate(shieldPop, [0, 1], [0.4, 1])})`,
              opacity: shieldPop,
              filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.8))',
            }}
          >
            <svg width="146" height="164" viewBox="0 0 120 136" fill="none">
              <path d="M60 6 L12 24 V66 C12 96 34 118 60 130 C86 118 108 96 108 66 V24 L60 6 Z" fill="#0f172a" stroke="#10B981" strokeWidth="6" />
              <path d="M40 66 L54 80 L82 48" stroke="#10B981" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
              {/* Grieta animada roja */}
              <path
                d="M66 10 L54 44 L70 58 L48 92 L62 124"
                stroke="#F43F5E"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="160"
                strokeDashoffset={160 * (1 - crackProg)}
              />
            </svg>
            <span
              style={{
                marginTop: -6,
                backgroundColor: '#F43F5E',
                color: '#FFFFFF',
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: '0.08em',
                padding: '5px 12px',
                borderRadius: 6,
                textTransform: 'uppercase',
              }}
            >
              Play Protect FAIL
            </span>
          </div>
        );
      })() : null}

      {/* Frase de remate exacta solicitada por el usuario */}
      <div
        style={{
          position: 'absolute',
          bottom: 162,
          left: 96,
          right: 96,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${interpolate(entradaRemate, [0, 1], [0.85, 1])})`,
          opacity: entradaRemate,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '3px solid #FACC15',
            borderRadius: 14,
            padding: '20px 38px',
            boxShadow: '0 18px 50px rgba(0,0,0,0.75)',
            transform: 'rotate(-0.8deg)',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 44,
              fontWeight: 900,
              color: '#F8FAFC',
              textAlign: 'center',
              letterSpacing: '-0.02em',
            }}
          >
            “Vaya, hasta Google sabe que en su{' '}
            <Circle color="#FB7185" strokeWidth={5} progress={progCirculo}>
              tienda hay virus
            </Circle>
            ”
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
