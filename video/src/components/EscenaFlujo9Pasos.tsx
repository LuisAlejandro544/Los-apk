/**
 * Contador visual de los 9 pasos del "Flujo Avanzado" de Google:
 * Checklist progresivo 1/9 -> 9/9 + reloj de 24:00:00 + sello "ADB EXENTO".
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

const PASOS = [
  'Abrir Ajustes del sistema',
  'Tocar 7 veces número de compilación',
  'Activar Opciones de desarrollador',
  'Entrar al menú de apps sin verificar',
  'Leer y aceptar advertencias legales',
  'Confirmar PIN / huella contra coacción',
  'Reiniciar el dispositivo',
  'Esperar cuenta regresiva obligatoria',
  'Reintentar instalar el APK',
];

export const EscenaFlujo9Pasos: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const dur = Math.max(durationInFrames - 30, 120);
  const pasoActivo = Math.min(9, Math.max(1, Math.ceil((frame / dur) * 9)));
  const horasRestantes = Math.max(
    0,
    Math.round(interpolate(frame, [20, dur], [24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const anilloPct = interpolate(frame, [20, dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const r = 122;
  const circ = 2 * Math.PI * r;
  const adbBadge = spring({ frame: Math.max(frame - 65, 0), fps, config: { damping: 12, stiffness: 150 } });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 76% 44%, #31121a 0%, #070b12 68%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '48px 82px 168px 82px',
      }}
    >
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FACC15', marginBottom: 6 }}>
          {escena.capitulo}
        </div>
        <h2 style={{ margin: 0, fontSize: 54, fontWeight: 900, letterSpacing: '-0.025em' }}>
          Una puerta trampa de 9 pasos
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.85fr', gap: 46, alignItems: 'center' }}>
        {/* Checklist 1/9 -> 9/9 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {PASOS.map((p, idx) => {
            const activo = idx + 1 <= pasoActivo;
            const e = spring({ frame: Math.max(frame - idx * Math.floor(dur / 11), 0), fps, config: { damping: 14, stiffness: 150 } });
            return (
              <div
                key={p}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '10px 18px',
                  borderRadius: 12,
                  backgroundColor: activo ? 'rgba(244, 63, 94, 0.16)' : 'rgba(15, 23, 42, 0.65)',
                  border: activo ? '1.5px solid rgba(251, 113, 133, 0.6)' : '1px solid rgba(255,255,255,0.06)',
                  opacity: interpolate(e, [0, 1], [0.45, 1]),
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    backgroundColor: activo ? '#FB7185' : 'rgba(255,255,255,0.1)',
                    color: activo ? '#090d16' : '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 17,
                    fontWeight: 900,
                    flexShrink: 0,
                  }}
                >
                  {idx + 1}
                </div>
                <span style={{ fontSize: 23, fontWeight: activo ? 700 : 500, color: activo ? '#F8FAFC' : '#94A3B8' }}>
                  {p}
                </span>
              </div>
            );
          })}
        </div>

        {/* Reloj circular 24:00:00 + paso counter + ADB exento */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
          <div style={{ position: 'relative', width: 290, height: 290, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="290" height="290" viewBox="0 0 290 290" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
              <circle cx="145" cy="145" r={r} stroke="rgba(255,255,255,0.1)" strokeWidth="18" fill="none" />
              <circle
                cx="145"
                cy="145"
                r={r}
                stroke="#FACC15"
                strokeWidth="18"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - anilloPct)}
              />
            </svg>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 64, fontWeight: 900, color: '#FACC15', lineHeight: 1 }}>
                {String(horasRestantes).padStart(2, '0')}:00
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#CBD5E1', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 6 }}>
                horas de espera
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#FB7185', marginTop: 8 }}>
                Paso {pasoActivo}/9
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.16)',
              border: '2px solid #10B981',
              borderRadius: 14,
              padding: '12px 26px',
              textAlign: 'center',
              opacity: adbBadge,
              transform: `scale(${interpolate(adbBadge, [0, 1], [0.85, 1])})`,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.12em', color: '#6EE7B7', textTransform: 'uppercase' }}>
              Excepción técnica
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#34D399' }}>
              ADB: 0:00:00 · Sin espera
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
