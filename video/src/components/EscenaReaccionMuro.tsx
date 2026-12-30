/**
 * Muro editorial animado con reacciones reales de la comunidad y expertos.
 * Incluye guiño animado a "Darth Android" (cita real de Cory Doctorow) cuando darth_android=true.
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

const DarthAndroidIcon: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const entry = spring({ frame: Math.max(frame - 48, 0), fps, config: { damping: 12, stiffness: 130 } });
  const flota = Math.sin(frame / 18) * 7;
  const glow = 0.55 + Math.sin(frame / 10) * 0.25;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(15, 20, 30, 0.88)',
        border: '2px solid rgba(244, 63, 94, 0.55)',
        borderRadius: 18,
        padding: '22px 26px',
        boxShadow: `0 18px 46px rgba(0,0,0,0.6), 0 0 36px rgba(244,63,94,${0.22 * glow})`,
        opacity: entry,
        transform: `translateY(${interpolate(entry, [0, 1], [28, 0]) + flota}px) scale(${interpolate(entry, [0, 1], [0.88, 1])})`,
      }}
    >
      <svg width="160" height="160" viewBox="0 0 180 180" fill="none">
        {/* Capa oscura */}
        <path d="M36 168 L52 88 Q90 66 128 88 L144 168 Z" fill="#0f172a" stroke="#F43F5E" strokeWidth="2.5" />
        {/* Cuello y hombros capa */}
        <path d="M46 100 Q90 78 134 100 L152 162 Q90 148 28 162 Z" fill="#111827" />
        {/* Antenas */}
        <line x1="68" y1="54" x2="54" y2="34" stroke="#3DDC84" strokeWidth="5" strokeLinecap="round" />
        <line x1="112" y1="54" x2="126" y2="34" stroke="#3DDC84" strokeWidth="5" strokeLinecap="round" />
        {/* Cúpula estilo robot verde */}
        <path d="M50 86 A40 40 0 0 1 130 86 Z" fill="#3DDC84" />
        {/* Casco/sombra oscura superior */}
        <path d="M44 86 A46 46 0 0 1 136 86 L124 86 A34 34 0 0 0 56 86 Z" fill="#090d16" opacity="0.72" />
        {/* Visor negro + ojos rojos brillantes */}
        <rect x="60" y="64" width="60" height="15" rx="7" fill="#090d16" />
        <circle cx="77" cy="71.5" r="4.5" fill="#F43F5E" opacity={glow + 0.25} />
        <circle cx="103" cy="71.5" r="4.5" fill="#F43F5E" opacity={glow + 0.25} />
        {/* Sable de luz rojo sutil */}
        <line x1="142" y1="148" x2="162" y2="86" stroke="#FB7185" strokeWidth="6" strokeLinecap="round" opacity={glow + 0.2} />
        <rect x="137" y="144" width="8" height="18" rx="2" transform="rotate(18 137 144)" fill="#64748B" />
      </svg>
      <div style={{ marginTop: 6, fontSize: 18, fontWeight: 900, letterSpacing: '0.1em', color: '#FB7185', textTransform: 'uppercase' }}>
        “Darth Android”
      </div>
      <div style={{ fontSize: 14, color: '#94A3B8', marginTop: 2 }}>
        Apodo de Cory Doctorow
      </div>
    </div>
  );
};

export const EscenaReaccionMuro: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const citas = escena.citas ?? [];
  const mostrarDarth = Boolean(escena.darth_android);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 20% 20%, #30131a 0%, #090b10 70%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '58px 88px 170px 88px',
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FB7185', marginBottom: 8 }}>
        {escena.capitulo}
      </div>
      <h2 style={{ margin: '0 0 34px 0', fontSize: 56, fontWeight: 900, letterSpacing: '-0.025em' }}>
        {escena.titulo}
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: mostrarDarth ? '1.35fr 0.65fr' : '1fr 1fr',
          gap: 28,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: mostrarDarth ? '1fr' : '1fr 1fr',
            gap: 20,
          }}
        >
          {citas.map((c, idx) => {
            const entrada = spring({
              frame: Math.max(frame - Math.round(c.inicio_seg * fps), 0),
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const inclinacion = idx % 2 === 0 ? -0.4 : 0.4;
            return (
              <div
                key={`${c.autor}-${idx}`}
                style={{
                  backgroundColor: 'rgba(15, 20, 30, 0.90)',
                  borderLeft: `6px solid ${c.acento}`,
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  borderRight: '1px solid rgba(255,255,255,0.1)',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 12,
                  padding: mostrarDarth ? '20px 26px' : '26px 30px',
                  boxShadow: '0 18px 44px rgba(0,0,0,0.45)',
                  opacity: entrada,
                  transform: `translateY(${interpolate(entrada, [0, 1], [28, 0])}px) rotate(${inclinacion}deg)`,
                }}
              >
                <p style={{ margin: '0 0 12px 0', fontSize: mostrarDarth ? 27 : 29, lineHeight: 1.28, fontWeight: 700, color: '#F8FAFC' }}>
                  “{c.frase}”
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: c.acento, display: 'inline-block' }} />
                  <span style={{ fontSize: 20, fontWeight: 800, color: c.acento }}>{c.autor}</span>
                  <span style={{ fontSize: 18, color: '#94A3B8' }}>· {c.rol}</span>
                </div>
              </div>
            );
          })}
        </div>

        {mostrarDarth ? <DarthAndroidIcon frame={frame} fps={fps} /> : null}
      </div>
    </AbsoluteFill>
  );
};
