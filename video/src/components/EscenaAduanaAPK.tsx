/**
 * Metáfora visual animada de "control de aeropuerto" para APKs:
 * Pasaporte APK verificado (APROBADO) vs. APK independiente sin ID (DENEGADO)
 * + cifra oficial "50×" de Google.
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

export const EscenaAduanaAPK: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrada = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const cardLeft = spring({ frame: Math.max(frame - 12, 0), fps, config: { damping: 14, stiffness: 125 } });
  const cardRight = spring({ frame: Math.max(frame - 36, 0), fps, config: { damping: 14, stiffness: 125 } });
  const stampAprobado = spring({ frame: Math.max(frame - 45, 0), fps, config: { damping: 9, stiffness: 220, mass: 0.7 } });
  const stampDenegado = spring({ frame: Math.max(frame - 78, 0), fps, config: { damping: 9, stiffness: 220, mass: 0.7 } });
  const contador50 = Math.round(
    interpolate(frame, [8, 52], [1, 50], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 18%, #13283d 0%, #070b12 72%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '54px 86px 168px 86px',
        overflow: 'hidden',
      }}
    >
      {/* Cabecera */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 42,
          opacity: entrada,
          transform: `translateY(${interpolate(entrada, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#38BDF8',
              marginBottom: 8,
            }}
          >
            {escena.capitulo}
          </div>
          <h2 style={{ margin: 0, fontSize: 56, fontWeight: 900, letterSpacing: '-0.025em' }}>
            Control de aduana para APKs
          </h2>
        </div>

        {/* Badge 50× */}
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            border: '3px solid #38BDF8',
            borderRadius: 18,
            padding: '14px 30px',
            textAlign: 'center',
            boxShadow: '0 14px 36px rgba(56,189,248,0.22)',
          }}
        >
          <div style={{ fontSize: 54, fontWeight: 900, color: '#38BDF8', lineHeight: 1 }}>
            {contador50}×
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#CBD5E1', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 4 }}>
            más malware (según Google)
          </div>
        </div>
      </div>

      {/* Dos carriles de aduana: Pasaporte APROBADO vs. Pasaporte DENEGADO */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 46, flex: 1, alignItems: 'center' }}>
        {/* Pasaporte 1: APROBADO */}
        <div
          style={{
            position: 'relative',
            background: 'linear-gradient(155deg, #102a43 0%, #0b1624 100%)',
            border: '2px solid rgba(52, 211, 153, 0.5)',
            borderRadius: 22,
            padding: '34px 38px',
            boxShadow: '0 26px 64px rgba(0,0,0,0.6)',
            opacity: cardLeft,
            transform: `translateX(${interpolate(cardLeft, [0, 1], [-48, 0])}px)`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
            <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.16em', color: '#34D399' }}>
              PASAPORTE · APK
            </span>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z" stroke="#34D399" strokeWidth="2" fill="rgba(52,211,153,0.14)" />
              <path d="M9 12l2 2 4-4" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 20, color: '#F8FAFC' }}>
            Desarrollador verificado
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 20, color: '#CBD5E1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
              <span style={{ color: '#94A3B8' }}>Identidad legal</span>
              <span style={{ fontWeight: 700, color: '#E2E8F0' }}>DNI / D-U-N-S ✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
              <span style={{ color: '#94A3B8' }}>Nombre de paquete</span>
              <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 18, color: '#34D399' }}>com.empresa.app</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#94A3B8' }}>Llave de firma</span>
              <span style={{ fontWeight: 700, color: '#34D399' }}>Registrada</span>
            </div>
          </div>

          {/* Sello APROBADO */}
          <div
            style={{
              position: 'absolute',
              bottom: 26,
              right: 24,
              border: '5px solid #10B981',
              color: '#10B981',
              backgroundColor: 'rgba(6, 78, 59, 0.35)',
              padding: '8px 22px',
              borderRadius: 10,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: '0.12em',
              transform: `rotate(-12deg) scale(${interpolate(stampAprobado, [0, 1], [2.4, 1])})`,
              opacity: interpolate(stampAprobado, [0, 0.25, 1], [0, 1, 1]),
              boxShadow: '0 8px 24px rgba(16,185,129,0.28)',
            }}
          >
            APROBADO
          </div>
        </div>

        {/* Pasaporte 2: DENEGADO */}
        <div
          style={{
            position: 'relative',
            background: 'linear-gradient(155deg, #2d121a 0%, #14090d 100%)',
            border: '2px solid rgba(244, 63, 94, 0.5)',
            borderRadius: 22,
            padding: '34px 38px',
            boxShadow: '0 26px 64px rgba(0,0,0,0.6)',
            opacity: cardRight,
            transform: `translateX(${interpolate(cardRight, [0, 1], [48, 0])}px)`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
            <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.16em', color: '#FB7185' }}>
              PASAPORTE · APK
            </span>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z" stroke="#FB7185" strokeWidth="2" fill="rgba(244,63,94,0.14)" />
              <path d="M9 9l6 6M15 9l-6 6" stroke="#FB7185" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>

          <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 20, color: '#F8FAFC' }}>
            App libre / sin registro
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 20, color: '#CBD5E1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
              <span style={{ color: '#94A3B8' }}>Identidad legal</span>
              <span style={{ fontWeight: 700, color: '#FB7185' }}>Anónimo / Sin DNI</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
              <span style={{ color: '#94A3B8' }}>Origen</span>
              <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 18, color: '#FCA5A5' }}>F-Droid / GitHub</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#94A3B8' }}>Llave de firma</span>
              <span style={{ fontWeight: 700, color: '#FB7185' }}>No verificada</span>
            </div>
          </div>

          {/* Sello DENEGADO */}
          <div
            style={{
              position: 'absolute',
              bottom: 26,
              right: 24,
              border: '5px solid #F43F5E',
              color: '#F43F5E',
              backgroundColor: 'rgba(136, 19, 55, 0.42)',
              padding: '8px 22px',
              borderRadius: 10,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: '0.12em',
              transform: `rotate(10deg) scale(${interpolate(stampDenegado, [0, 1], [2.5, 1])})`,
              opacity: interpolate(stampDenegado, [0, 0.25, 1], [0, 1, 1]),
              boxShadow: '0 8px 24px rgba(244,63,94,0.34)',
            }}
          >
            DENEGADO
          </div>
        </div>
      </div>

      {/* Nota inferior */}
      <div
        style={{
          marginTop: 22,
          textAlign: 'center',
          fontSize: 22,
          fontWeight: 600,
          color: '#94A3B8',
        }}
      >
        “Verificar quién eres, no revisar tu maleta” — el argumento oficial de Google
      </div>
    </AbsoluteFill>
  );
};
