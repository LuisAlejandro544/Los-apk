/**
 * Gráfico animado con contadores de las multas históricas en Bruselas (julio 2026):
 * TJUE Android (€4.125M) + DMA Buscador (€460M) + DMA Google Play (€430M) = €5.015M.
 */
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { Escena } from '../types';

const MULTAS = [
  { label: 'TJUE · Caso Android', fecha: '2 jul 2026 (firme)', monto: 4125, color: '#FB7185', pct: 100 },
  { label: 'DMA · Buscador', fecha: '23 jul 2026', monto: 460, color: '#FACC15', pct: 28 },
  { label: 'DMA · Google Play', fecha: '23 jul 2026', monto: 430, color: '#38BDF8', pct: 26 },
];

export const EscenaMultasDMA: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prog = interpolate(frame, [10, 72], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const total = Math.round(5015 * prog);
  const badge = spring({ frame: Math.max(frame - 68, 0), fps, config: { damping: 12, stiffness: 150 } });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 80% 20%, #1e293b 0%, #070b12 72%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '58px 92px 175px 92px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 44 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FACC15', marginBottom: 8 }}>
            {escena.capitulo}
          </div>
          <h2 style={{ margin: 0, fontSize: 58, fontWeight: 900, letterSpacing: '-0.025em' }}>
            {escena.titulo}
          </h2>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            border: '3px solid #FACC15',
            borderRadius: 18,
            padding: '16px 32px',
            textAlign: 'right',
            boxShadow: '0 16px 40px rgba(250,204,21,0.18)',
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.12em', color: '#94A3B8', textTransform: 'uppercase' }}>
            Total acumulado en UE
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, color: '#FACC15', lineHeight: 1.05 }}>
            €{total.toLocaleString('es-ES')}M
          </div>
        </div>
      </div>

      {/* Barras animadas */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28, marginTop: 12 }}>
        {MULTAS.map((m, idx) => {
          const entry = spring({ frame: Math.max(frame - idx * 14, 0), fps, config: { damping: 14, stiffness: 120 } });
          const barProg = interpolate(frame, [idx * 14 + 8, idx * 14 + 58], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const valor = Math.round(m.monto * barProg);
          return (
            <div
              key={m.label}
              style={{
                opacity: entry,
                transform: `translateX(${interpolate(entry, [0, 1], [-32, 0])}px)`,
                backgroundColor: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderLeft: `6px solid ${m.color}`,
                borderRadius: '0 16px 16px 0',
                padding: '22px 28px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                <div>
                  <span style={{ fontSize: 28, fontWeight: 800, color: '#F8FAFC' }}>{m.label}</span>
                  <span style={{ fontSize: 19, color: '#94A3B8', marginLeft: 16 }}>{m.fecha}</span>
                </div>
                <div style={{ fontSize: 40, fontWeight: 900, color: m.color }}>
                  €{valor.toLocaleString('es-ES')}M
                </div>
              </div>
              <div style={{ width: '100%', height: 22, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${m.pct * barProg}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${m.color} 0%, ${m.color}cc 100%)`,
                    borderRadius: 12,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Remate visual efecto rebote */}
      <div
        style={{
          marginTop: 32,
          display: 'flex',
          justifyContent: 'center',
          opacity: badge,
          transform: `scale(${interpolate(badge, [0, 1], [0.88, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(244, 63, 94, 0.16)',
            border: '2px solid #FB7185',
            borderRadius: 14,
            padding: '12px 30px',
            fontSize: 24,
            fontWeight: 800,
            color: '#FFE4E6',
          }}
        >
          Apertura exigida por DMA → Google responde con control central de identidad
        </div>
      </div>
    </AbsoluteFill>
  );
};
