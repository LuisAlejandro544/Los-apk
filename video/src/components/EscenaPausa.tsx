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
