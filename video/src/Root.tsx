/**
 * Registro de composiciones de Remotion.
 * Lee el guion y las marcas de palabra generadas por Edge-TTS, y calcula
 * la duración total descontando las transiciones superpuestas.
 */
import React from 'react';
import { Composition } from 'remotion';
import guionInicial from '../data/guion_escenas.json';
import subsInicial from '../data/subtitulos_tiempos.json';
import { Documental, framesTotalesConTransiciones } from './Documental';
import type { GuionDocumental, PalabraTiempo } from './types';

const guionBase = guionInicial as GuionDocumental;
const subsBase = subsInicial as Record<string, PalabraTiempo[]>;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Documental"
      component={Documental}
      durationInFrames={framesTotalesConTransiciones(guionBase)}
      fps={guionBase.fps || 30}
      width={guionBase.ancho || 1920}
      height={guionBase.alto || 1080}
      defaultProps={{ guion: guionBase, subtitulos: subsBase }}
      calculateMetadata={({ props }) => {
        const guion = props.guion ?? guionBase;
        return {
          fps: guion.fps || 30,
          width: guion.ancho || 1920,
          height: guion.alto || 1080,
          durationInFrames: framesTotalesConTransiciones(guion),
        };
      }}
    />
  );
};
