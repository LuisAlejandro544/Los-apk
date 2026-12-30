/**
 * Composición principal del documental.
 * Recorre todas las escenas definidas en el guion JSON, encadena sus duraciones
 * en fotogramas y reproduce la pista de voz asociada cuando existe.
 */
import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Series, staticFile, useVideoConfig } from 'remotion';
import { EscenaTarjeta } from './components/EscenaTarjeta';
import { Subtitulos } from './components/Subtitulos';
import type { GuionDocumental } from './types';

export type DocumentalProps = {
  guion: GuionDocumental;
}

export const Documental: React.FC<DocumentalProps> = ({ guion }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#090b10' }}>
      <Series>
        {guion.escenas.map((escena, indice) => {
          const pausa = escena.pausa_despues_segundos ?? 0.35;
          const duracionFrames = Math.max(
            Math.round((escena.duracion_segundos + pausa) * fps),
            fps
          );

          return (
            <Series.Sequence key={escena.id} durationInFrames={duracionFrames}>
              <AbsoluteFill>
                <EscenaTarjeta
                  escena={escena}
                  indice={indice}
                  total={guion.escenas.length}
                />
                {escena.audio ? <Audio src={staticFile(escena.audio)} /> : null}
                <Subtitulos texto={escena.texto_subtitulo} />
              </AbsoluteFill>
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
