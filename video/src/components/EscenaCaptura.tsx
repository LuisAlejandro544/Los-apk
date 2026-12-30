/**
 * Componente visual para mostrar capturas web reales con desplazamiento vertical suave.
 * Simula la navegación documental sobre artículos y portales oficiales mientras se
 * reproducen los subtítulos y la narración.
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

interface EscenaCapturaProps {
  escena: Escena;
  indice: number;
  total: number;
}

const ACENTO_POR_ESTILO: Record<Escena['estilo'], string> = {
  gancho: '#F97316',
  capitulo: '#38BDF8',
  dato: '#34D399',
  alerta: '#FB7185',
  cierre: '#FACC15',
};

export const EscenaCaptura: React.FC<EscenaCapturaProps> = ({ escena, indice, total }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const captura = escena.captura!;
  const acento = ACENTO_POR_ESTILO[escena.estilo] ?? '#38BDF8';

  const duracionSegura = Math.max(durationInFrames - 1, 1);

  // Curva suave de entrada y salida para el desplazamiento hacia abajo
  const progresoScroll = interpolate(frame, [0, duracionSegura], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const posYPorcentaje = interpolate(
    progresoScroll,
    [0, 1],
    [captura.scroll_desde, captura.scroll_hasta]
  );

  const zoom = interpolate(
    progresoScroll,
    [0, 1],
    [captura.zoom_desde ?? 1.0, captura.zoom_hasta ?? 1.03]
  );

  const entradaOpacidad = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Se desplaza la imagen usando su altura natural escalada al ancho del visor (1520px)
  // y descontando el alto visible del contenedor (~770px) para evitar espacios vacíos.
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 0%, #161b26 0%, #090b10 72%)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Barra superior de progreso */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 5,
          width: `${progresoScroll * 100}%`,
          backgroundColor: acento,
          zIndex: 20,
        }}
      />

      {/* Encabezado editorial compacto */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 88,
          right: 88,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 15,
          opacity: entradaOpacidad,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 10,
              height: 36,
              borderRadius: 4,
              backgroundColor: acento,
            }}
          />
          <div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                color: acento,
              }}
            >
              {escena.capitulo}
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: '#F1F5F9',
                letterSpacing: '-0.015em',
              }}
            >
              {escena.titulo}
            </div>
          </div>
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: 'rgba(226, 232, 240, 0.65)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {String(indice + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>

      {/* Marco tipo navegador documental */}
      <div
        style={{
          position: 'absolute',
          top: 108,
          left: 110,
          right: 110,
          bottom: 138,
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6)',
          backgroundColor: '#FFFFFF',
          opacity: entradaOpacidad,
        }}
      >
        {/* Barra de fuente del navegador */}
        <div
          style={{
            height: 46,
            backgroundColor: '#0f172a',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 22px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                backgroundColor: '#ef4444',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                backgroundColor: '#f59e0b',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                marginLeft: 16,
                fontSize: 17,
                color: '#CBD5E1',
                fontWeight: 500,
              }}
            >
              {captura.etiqueta_fuente}
            </span>
          </div>
          {captura.referencia ? (
            <span
              style={{
                fontSize: 15,
                color: '#64748B',
                fontFamily: 'ui-monospace, monospace',
              }}
            >
              {captura.referencia}
            </span>
          ) : null}
        </div>

        {/* Ventana de desplazamiento vertical suave sobre la captura */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 'calc(100% - 46px)',
            overflow: 'hidden',
            backgroundColor: '#FFFFFF',
          }}
        >
          <Img
            src={staticFile(captura.archivo)}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              transform: `translateY(${-posYPorcentaje * 100}%) scale(${zoom})`,
              transformOrigin: 'top center',
            }}
          />
        </div>
      </div>

      {/* Degradado inferior para garantizar contraste total de los subtítulos */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 230,
          background:
            'linear-gradient(to top, rgba(9, 11, 16, 0.96) 0%, rgba(9, 11, 16, 0.65) 55%, rgba(9, 11, 16, 0) 100%)',
          pointerEvents: 'none',
          zIndex: 12,
        }}
      />
    </AbsoluteFill>
  );
};
