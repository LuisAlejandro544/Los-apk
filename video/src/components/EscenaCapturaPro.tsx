/**
 * Muestra capturas reales de la web con lenguaje visual de documental:
 * - Acercamiento real de cámara (zoom + paneo) directo al párrafo citado.
 * - Subrayado animado tipo marcador fluorescente sobre las coordenadas exactas.
 * - Sin barras gigantes ni estética de presentación automática.
 */
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { Escena } from '../types';

const COLOR_MARCADOR: Record<string, string> = {
  amarillo: 'rgba(250, 204, 21, 0.58)',
  rojo: 'rgba(244, 63, 94, 0.42)',
  cian: 'rgba(56, 189, 248, 0.46)',
};

export const EscenaCapturaPro: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const cap = escena.captura!;

  const dur = Math.max(durationInFrames - 1, 1);
  const t = interpolate(frame, [0, dur], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const zoom = interpolate(t, [0, 1], [cap.zoom_desde, cap.zoom_hasta]);
  const focoY = interpolate(t, [0, 1], [cap.foco_y_desde, cap.foco_y_hasta]);
  const focoX = cap.foco_x ?? 0.5;

  // Dimensiones base de la captura encajada a 1680px de ancho dentro del lienzo 1920x1080
  const baseW = 1680;
  const baseH = baseW * (cap.alto_px / cap.ancho_px);

  // Micro deriva sutil orgánica estilo cámara en mano muy estabilizada
  const derivaX = Math.sin(frame / 42) * 5;
  const derivaY = Math.cos(frame / 51) * 4;

  // Mover el punto (focoX, focoY) de la captura al centro visual de la pantalla (960, 500)
  const centroX = 960;
  const centroY = 500;
  const tx = centroX - focoX * baseW * zoom + derivaX;
  const ty = centroY - focoY * baseH * zoom + derivaY;

  const tinte =
    cap.tinte === 'alerta'
      ? 'rgba(127, 29, 29, 0.14)'
      : cap.tinte === 'frio'
        ? 'rgba(12, 74, 110, 0.12)'
        : 'rgba(0,0,0,0)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0a0d12',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Lienzo de cámara que hace zoom + paneo real sobre la página */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: baseW,
          height: baseH,
          transform: `translate(${tx}px, ${ty}px) scale(${zoom})`,
          transformOrigin: '0 0',
          boxShadow: '0 32px 90px rgba(0, 0, 0, 0.65)',
          backgroundColor: '#FFFFFF',
          borderRadius: 10,
          overflow: 'hidden',
        }}
      >
        <Img
          src={staticFile(cap.archivo)}
          style={{
            width: baseW,
            height: baseH,
            display: 'block',
          }}
        />

        {/* Resaltados exactos tipo marcador animado */}
        {(cap.resaltados ?? []).map((r, i) => {
          const inicioF = r.inicio_seg * fps;
          const prog = interpolate(frame, [inicioF, inicioF + 18], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const padX = baseW * 0.004;
          const padY = baseH * 0.0022;
          return (
            <div
              key={`${i}-${r.x}-${r.y}`}
              style={{
                position: 'absolute',
                left: r.x * baseW - padX,
                top: r.y * baseH - padY,
                width: r.w * baseW + padX * 2,
                height: Math.max(r.h * baseH + padY * 2, 16),
                backgroundColor: COLOR_MARCADOR[r.color ?? 'amarillo'],
                mixBlendMode: 'multiply',
                borderRadius: 4,
                transform: `scaleX(${prog})`,
                transformOrigin: 'left center',
                boxShadow:
                  prog > 0.1 ? '0 0 0 1px rgba(0,0,0,0.06)' : 'none',
              }}
            />
          );
        })}
      </div>

      {/* Tinte editorial suave opcional */}
      <AbsoluteFill style={{ backgroundColor: tinte, pointerEvents: 'none' }} />

      {/* Gradiente superior e inferior para legibilidad limpia */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(6,8,12,0.72) 0%, rgba(6,8,12,0) 19%, rgba(6,8,12,0) 72%, rgba(6,8,12,0.84) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Distintivo discreto de fuente (esquina superior izquierda) */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 44,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(10, 13, 20, 0.84)',
          borderLeft: '4px solid #FACC15',
          padding: '9px 18px',
          borderRadius: '0 8px 8px 0',
          boxShadow: '0 10px 26px rgba(0,0,0,0.4)',
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#FACC15',
          }}
        >
          {escena.capitulo}
        </span>
        <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
        <span style={{ fontSize: 18, fontWeight: 500, color: '#E2E8F0' }}>
          {cap.etiqueta_fuente}
        </span>
      </div>

      {/* Referencia sutil en la esquina superior derecha */}
      {cap.referencia ? (
        <div
          style={{
            position: 'absolute',
            top: 34,
            right: 44,
            fontSize: 15,
            fontFamily: 'ui-monospace, monospace',
            color: 'rgba(226, 232, 240, 0.72)',
            backgroundColor: 'rgba(10, 13, 20, 0.72)',
            padding: '7px 14px',
            borderRadius: 6,
          }}
        >
          {cap.referencia}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
