/**
 * Subtítulos dinámicos estilo creador profesional de YouTube:
 * - Bloques cortos de 4 palabras para máxima retención y lectura rápida en móvil.
 * - Palabra activa sincronizada con las marcas reales WordBoundary de Edge-TTS.
 * - Sombra y contraste alto sin cajas gigantes ni aspecto de plantilla de IA.
 */
import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PalabraTiempo } from '../types';

interface SubtitulosProProps {
  textoFallback: string;
  palabras?: PalabraTiempo[];
}

const TAMANO_BLOQUE = 5;

export const SubtitulosPro: React.FC<SubtitulosProProps> = ({
  textoFallback,
  palabras,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const tiempoActualMs = (frame / fps) * 1000;

  const listaPalabras = useMemo<PalabraTiempo[]>(() => {
    if (palabras && palabras.length > 0) {
      return palabras;
    }
    const tokens = textoFallback.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return [];
    const totalMs = (durationInFrames / fps) * 1000;
    const paso = totalMs / tokens.length;
    return tokens.map((texto, idx) => ({
      texto,
      inicio_ms: idx * paso,
      fin_ms: (idx + 1) * paso,
    }));
  }, [palabras, textoFallback, durationInFrames, fps]);

  const bloques = useMemo(() => {
    const out: PalabraTiempo[][] = [];
    for (let i = 0; i < listaPalabras.length; i += TAMANO_BLOQUE) {
      out.push(listaPalabras.slice(i, i + TAMANO_BLOQUE));
    }
    return out;
  }, [listaPalabras]);

  if (bloques.length === 0) return null;

  // Encontrar el bloque que corresponde al milisegundo actual
  let idxBloque = bloques.findIndex((b, idx) => {
    const inicio = b[0].inicio_ms;
    const fin = idx < bloques.length - 1 ? bloques[idx + 1][0].inicio_ms : b[b.length - 1].fin_ms + 700;
    return tiempoActualMs >= inicio && tiempoActualMs < fin;
  });

  if (idxBloque === -1) {
    idxBloque = tiempoActualMs < bloques[0][0].inicio_ms ? 0 : bloques.length - 1;
  }

  const bloqueActual = bloques[idxBloque];
  const inicioBloqueFrame = (bloqueActual[0].inicio_ms / 1000) * fps;
  const entrada = interpolate(frame, [inicioBloqueFrame, inicioBloqueFrame + 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 54,
        left: 110,
        right: 110,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 60,
        pointerEvents: 'none',
        opacity: Math.max(entrada, 0.85),
        transform: `translateY(${interpolate(entrada, [0, 1], [10, 0])}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 14px',
          padding: '10px 24px',
          borderRadius: 10,
          backgroundColor: 'rgba(8, 10, 15, 0.72)',
          backdropFilter: 'blur(6px)',
          maxWidth: 1380,
        }}
      >
        {bloqueActual.map((pal, i) => {
          const activa =
            tiempoActualMs >= pal.inicio_ms - 40 && tiempoActualMs <= pal.fin_ms + 80;
          const pasada = tiempoActualMs > pal.fin_ms + 80;

          return (
            <span
              key={`${idxBloque}-${i}-${pal.texto}`}
              style={{
                display: 'inline-block',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 44,
                fontWeight: 900,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: activa ? '#FACC15' : pasada ? '#F8FAFC' : '#E2E8F0',
                transform: activa ? 'scale(1.07)' : 'scale(1)',
                textShadow: activa
                  ? '0 4px 18px rgba(0,0,0,0.95), 0 0 22px rgba(250,204,21,0.35)'
                  : '0 4px 16px rgba(0,0,0,0.95), 0 1px 3px rgba(0,0,0,1)',
              }}
            >
              {pal.texto}
            </span>
          );
        })}
      </div>
    </div>
  );
};
