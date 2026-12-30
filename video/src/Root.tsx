/**
 * Registro de composiciones de Remotion.
 * Lee el guion JSON y calcula dinámicamente la duración total del vídeo
 * sumando los fotogramas de cada escena.
 */
import React from 'react';
import { Composition } from 'remotion';
import guionInicial from '../data/guion_escenas.json';
import { Documental } from './Documental';
import type { GuionDocumental } from './types';

const guionBase = guionInicial as GuionDocumental;

function calcularFramesTotales(guion: GuionDocumental): number {
  const fps = guion.fps || 30;
  return guion.escenas.reduce((total, escena) => {
    const pausa = escena.pausa_despues_segundos ?? 0.35;
    return total + Math.max(Math.round((escena.duracion_segundos + pausa) * fps), fps);
  }, 0);
}

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Documental"
      component={Documental}
      durationInFrames={calcularFramesTotales(guionBase)}
      fps={guionBase.fps || 30}
      width={guionBase.ancho || 1920}
      height={guionBase.alto || 1080}
      defaultProps={{ guion: guionBase }}
      calculateMetadata={({ props }) => {
        const guion = props.guion ?? guionBase;
        return {
          fps: guion.fps || 30,
          width: guion.ancho || 1920,
          height: guion.alto || 1080,
          durationInFrames: calcularFramesTotales(guion),
        };
      }}
    />
  );
};
