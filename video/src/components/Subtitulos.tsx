/**
 * Componente visual de subtítulos para estilo documental en YouTube.
 * Mantiene alto contraste y legibilidad tanto en pantallas grandes como en teléfonos.
 */
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface SubtitulosProps {
  texto: string;
}

export const Subtitulos: React.FC<SubtitulosProps> = ({ texto }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
  });

  if (!texto.trim()) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 42,
        left: 96,
        right: 96,
        display: 'flex',
        justifyContent: 'center',
        opacity,
        zIndex: 30,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(10, 12, 18, 0.90)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 12,
          padding: '16px 26px',
          maxWidth: 1420,
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
        }}
      >
        <p
          style={{
            margin: 0,
            color: '#F8FAFC',
            fontSize: 31,
            lineHeight: 1.36,
            fontWeight: 500,
            textAlign: 'center',
            letterSpacing: '-0.01em',
          }}
        >
          {texto}
        </p>
      </div>
    </div>
  );
};
