/**
 * Muestra capturas reales de la web con lenguaje visual de documental:
 * - Acercamiento real de cámara (zoom + paneo) con límites seguros para no recortar texto izquierdo.
 * - Subrayado animado tipo marcador fluorescente sobre las coordenadas exactas verificadas.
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

const COLOR_MARCADOR: Record<string, string> = {
  amarillo: 'rgba(250, 204, 21, 0.56)',
  rojo: 'rgba(244, 63, 94, 0.44)',
  cian: 'rgba(56, 189, 248, 0.48)',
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
  const scaledW = baseW * zoom;
  const scaledH = baseH * zoom;

  // Sin micro-deriva continua: mantiene el texto nítido y mejora la compresión H.264

  // Mover el punto (focoX, focoY) al centro visual de la pantalla (960, 505)
  const centroX = 960;
  const centroY = 505;
  let tx = centroX - focoX * scaledW;
  let ty = centroY - focoY * scaledH;

  // Evitar recortar los bordes izquierdo/derecho cuando la página hace zoom
  if (scaledW <= 1840) {
    tx = (1920 - scaledW) / 2;
  } else {
    const minTx = 1920 - scaledW - 24;
    const maxTx = 24;
    tx = Math.max(minTx, Math.min(maxTx, tx));
  }
  if (scaledH <= 960) {
    ty = (1080 - scaledH) / 2 - 20;
  } else {
    const minTy = 1080 - scaledH - 135;
    const maxTy = 78;
    ty = Math.max(minTy, Math.min(maxTy, ty));
  }



  const tinte =
    cap.tinte === 'alerta'
      ? 'rgba(127, 29, 29, 0.12)'
      : cap.tinte === 'frio'
        ? 'rgba(12, 74, 110, 0.10)'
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
          const padX = baseW * 0.0028;
          const padY = baseH * 0.0014;
          return (
            <div
              key={`${i}-${r.x}-${r.y}`}
              style={{
                position: 'absolute',
                left: r.x * baseW - padX,
                top: r.y * baseH - padY,
                width: r.w * baseW + padX * 2,
                height: r.h * baseH + padY * 2,
                backgroundColor: COLOR_MARCADOR[r.color ?? 'amarillo'],
                mixBlendMode: 'multiply',
                borderRadius: 4,
                transform: `scaleX(${prog})`,
                transformOrigin: 'left center',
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
            'linear-gradient(180deg, rgba(6,8,12,0.72) 0%, rgba(6,8,12,0) 17%, rgba(6,8,12,0) 76%, rgba(6,8,12,0.84) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Overlay gráfico opcional: billetes/$ y sello PATROCINADO para clones en anuncios */}
      {cap.overlay_grafico === 'billetes_anuncio' ? (() => {
        const popAnuncio = spring({ frame: Math.max(frame - 22, 0), fps, config: { damping: 11, stiffness: 170 } });
        const billetes = [
          { x: 120, y: 120, r: -14, d: 24 },
          { x: 195, y: 210, r: 10, d: 34 },
          { x: 96, y: 280, r: -8, d: 44 },
        ];
        return (
          <AbsoluteFill style={{ pointerEvents: 'none' }}>
            <div
              style={{
                position: 'absolute',
                top: 96,
                right: 52,
                backgroundColor: '#10B981',
                color: '#052e16',
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: '0.08em',
                padding: '10px 22px',
                borderRadius: 10,
                border: '3px solid #052e16',
                boxShadow: '0 14px 36px rgba(16,185,129,0.4)',
                transform: `rotate(6deg) scale(${interpolate(popAnuncio, [0, 1], [0.4, 1])})`,
                opacity: popAnuncio,
              }}
            >
              $$$ PATROCINADO ✓
            </div>
            {billetes.map((b, i) => {
              const bp = spring({ frame: Math.max(frame - b.d, 0), fps, config: { damping: 12, stiffness: 120 } });
              const driftY = Math.sin((frame + i * 14) / 14) * 8;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    right: b.x,
                    top: b.y + driftY,
                    width: 96,
                    height: 50,
                    borderRadius: 8,
                    backgroundColor: '#059669',
                    border: '3px solid #A7F3D0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    fontWeight: 900,
                    color: '#ECFDF5',
                    transform: `rotate(${b.r}deg) scale(${bp})`,
                    opacity: interpolate(bp, [0, 1], [0, 0.92]),
                    boxShadow: '0 12px 28px rgba(0,0,0,0.55)',
                  }}
                >
                  $
                </div>
              );
            })}
          </AbsoluteFill>
        );
      })() : null}

      {/* Overlay gráfico opcional: barra de estadísticas (Keep Android Open) */}
      {cap.overlay_grafico === 'barra_stats' && cap.stats && cap.stats.length > 0 ? (
        <div
          style={{
            position: 'absolute',
            bottom: 148,
            left: 96,
            right: 96,
            display: 'flex',
            justifyContent: 'center',
            gap: 24,
            pointerEvents: 'none',
          }}
        >
          {cap.stats.map((st, i) => {
            const ep = spring({ frame: Math.max(frame - (10 + i * 10), 0), fps, config: { damping: 13, stiffness: 150 } });
            const c = st.color ?? '#FACC15';
            return (
              <div
                key={st.etiqueta}
                style={{
                  backgroundColor: 'rgba(10, 13, 20, 0.92)',
                  border: `2px solid ${c}`,
                  borderRadius: 14,
                  padding: '12px 28px',
                  textAlign: 'center',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.65)',
                  opacity: ep,
                  transform: `translateY(${interpolate(ep, [0, 1], [24, 0])}px)`,
                }}
              >
                <div style={{ fontSize: 40, fontWeight: 900, color: c, lineHeight: 1 }}>{st.valor}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#E2E8F0', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 4 }}>
                  {st.etiqueta}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* Distintivo discreto de fuente (esquina superior izquierda) */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 44,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(10, 13, 20, 0.86)',
          borderLeft: '4px solid #FACC15',
          padding: '8px 18px',
          borderRadius: '0 8px 8px 0',
          boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
        }}
      >
        <span
          style={{
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#FACC15',
          }}
        >
          {escena.capitulo}
        </span>
        <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
        <span style={{ fontSize: 17, fontWeight: 500, color: '#E2E8F0' }}>
          {cap.etiqueta_fuente}
        </span>
      </div>

      {/* Referencia sutil en la esquina superior derecha */}
      {cap.referencia ? (
        <div
          style={{
            position: 'absolute',
            top: 30,
            right: 44,
            fontSize: 15,
            fontFamily: 'ui-monospace, monospace',
            color: 'rgba(226, 232, 240, 0.78)',
            backgroundColor: 'rgba(10, 13, 20, 0.76)',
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
