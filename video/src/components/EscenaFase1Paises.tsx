/**
 * Mapa editorial minimalista de la Fase 1 (30 de septiembre de 2026):
 * 4 países (Brasil, Indonesia, Singapur, Tailandia) + las 7 grandes tiendas participantes.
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

const PAISES = [
  { nombre: 'Brasil', sigla: 'BR', nota: 'Bloqueo antifraude 2024', x: 26, y: 64, color: '#FACC15' },
  { nombre: 'Tailandia', sigla: 'TH', nota: 'Fase 1 · 30 sep', x: 66, y: 46, color: '#FB7185' },
  { nombre: 'Singapur', sigla: 'SG', nota: 'Bloqueo antifraude 2024', x: 74, y: 58, color: '#38BDF8' },
  { nombre: 'Indonesia', sigla: 'ID', nota: 'Fase 1 · 30 sep', x: 82, y: 69, color: '#FB7185' },
];

const TIENDAS = [
  'Google Play',
  'Samsung Galaxy Store',
  'Xiaomi GetApps',
  'OPPO App Market',
  'vivo V-Appstore',
  'HONOR App Market',
  'Transsion Palm Store',
];

export const EscenaFase1Paises: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const header = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const prog2027 = interpolate(frame, [45, 160], [18, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 24% 25%, #2a1118 0%, #070b12 72%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '50px 84px 168px 84px',
      }}
    >
      <div style={{ opacity: header, transform: `translateY(${interpolate(header, [0, 1], [-16, 0])}px)`, marginBottom: 26 }}>
        <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FB7185', marginBottom: 6 }}>
          {escena.capitulo}
        </div>
        <h2 style={{ margin: 0, fontSize: 54, fontWeight: 900, letterSpacing: '-0.025em' }}>
          4 países piloto · 7 grandes tiendas
        </h2>
      </div>

      {/* Mapa estilizado SVG con los 4 pins */}
      <div
        style={{
          position: 'relative',
          height: 360,
          borderRadius: 22,
          backgroundColor: 'rgba(15, 23, 42, 0.72)',
          border: '1px solid rgba(255,255,255,0.1)',
          overflow: 'hidden',
          marginBottom: 28,
        }}
      >
        {/* Cuadrícula tipo radar */}
        <AbsoluteFill
          style={{
            backgroundImage:
              'linear-gradient(rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.06) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        {/* Siluetas muy limpias y geométricas de continentes */}
        <svg viewBox="0 0 1000 360" style={{ width: '100%', height: '100%', position: 'relative' }}>
          <path d="M120 70 Q190 50 245 100 L220 155 L170 150 L130 120 Z" fill="rgba(148,163,184,0.14)" />
          <path d="M210 175 L275 182 L310 240 L270 325 L235 310 L215 245 Z" fill="rgba(250,204,21,0.22)" stroke="rgba(250,204,21,0.4)" strokeWidth="2" />
          <path d="M430 68 L565 55 L590 125 L485 130 L435 110 Z" fill="rgba(148,163,184,0.14)" />
          <path d="M445 140 L545 145 L560 250 L495 305 L455 240 Z" fill="rgba(148,163,184,0.14)" />
          <path d="M590 60 L820 65 L860 155 L710 190 L605 160 Z" fill="rgba(148,163,184,0.16)" />
          <path d="M645 150 L700 165 L695 205 L655 190 Z" fill="rgba(244,63,94,0.24)" stroke="rgba(244,63,94,0.45)" strokeWidth="2" />
          <path d="M725 215 L860 220 L850 260 L735 255 Z" fill="rgba(244,63,94,0.24)" stroke="rgba(244,63,94,0.45)" strokeWidth="2" />
          <path d="M760 280 L870 285 L855 335 L770 328 Z" fill="rgba(148,163,184,0.14)" />
          {/* Arco de expansión desde Brasil al sudeste asiático */}
          <path
            d="M260 230 Q490 50 740 205"
            fill="none"
            stroke="rgba(250,204,21,0.45)"
            strokeWidth="3"
            strokeDasharray="10 10"
          />
        </svg>

        {/* Pins pulsantes */}
        {PAISES.map((p, i) => {
          const entry = spring({ frame: Math.max(frame - (10 + i * 16), 0), fps, config: { damping: 11, stiffness: 160 } });
          const pulse = 1 + Math.sin((frame + i * 11) / 8) * 0.18;
          return (
            <div
              key={p.sigla}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: `translate(-50%, -50%) scale(${entry})`,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: p.color,
                  boxShadow: `0 0 0 ${8 * pulse}px ${p.color}33`,
                  border: '3px solid #090d16',
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  backgroundColor: 'rgba(9, 13, 22, 0.92)',
                  border: `2px solid ${p.color}`,
                  borderRadius: 10,
                  padding: '6px 14px',
                  whiteSpace: 'nowrap',
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.1 }}>{p.nombre}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: p.color }}>{p.nota}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 7 tiendas participantes */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginBottom: 24 }}>
        {TIENDAS.map((t, i) => {
          const e = spring({ frame: Math.max(frame - (40 + i * 8), 0), fps, config: { damping: 14, stiffness: 150 } });
          return (
            <div
              key={t}
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1.5px solid rgba(56, 189, 248, 0.45)',
                borderRadius: 12,
                padding: '10px 20px',
                fontSize: 21,
                fontWeight: 800,
                color: '#E2E8F0',
                opacity: e,
                transform: `translateY(${interpolate(e, [0, 1], [16, 0])}px)`,
              }}
            >
              {t}
            </div>
          );
        })}
      </div>

      {/* Barra rumbo a 2027 */}
      <div style={{ backgroundColor: 'rgba(15,23,42,0.85)', borderRadius: 12, padding: '12px 22px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800, marginBottom: 8 }}>
          <span style={{ color: '#FACC15' }}>Sep 2026 · Fase 1 (7 tiendas en 4 países)</span>
          <span style={{ color: '#FB7185' }}>Ene 2027 → Despliegue Global</span>
        </div>
        <div style={{ height: 10, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{ width: `${prog2027}%`, height: '100%', background: 'linear-gradient(90deg, #FACC15 0%, #FB7185 100%)' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
