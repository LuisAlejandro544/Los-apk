/**
 * Composición principal v3 (Checkpoint 1 + 2: Flujo Avanzado):
 * - Usa <TransitionSeries> con fundidos, barridos y cortes secos (pausa cómica y memes).
 * - Integra cama musical ambiente a volumen bajo + SFX documentales y de meme.
 * - Combina capturas reales EN ESPAÑOL con zoom/marcador, íconos 3D, memes y subtítulos Pro.
 */
import React from 'react';
import { Audio } from '@remotion/media';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { AbsoluteFill, staticFile, useVideoConfig } from 'remotion';
import { CapaCinematografica } from './components/CapaCinematografica';
import { EscenaAduanaAPK } from './components/EscenaAduanaAPK';
import { EscenaCapturaPro } from './components/EscenaCapturaPro';
import { EscenaFase1Paises } from './components/EscenaFase1Paises';
import { EscenaFlujo9Pasos } from './components/EscenaFlujo9Pasos';
import { EscenaMultasDMA } from './components/EscenaMultasDMA';
import { EscenaIcono3D } from './components/EscenaIcono3D';
import { EscenaIntroRobot } from './components/EscenaIntroRobot';
import { EscenaMeme } from './components/EscenaMeme';
import { EscenaPausa } from './components/EscenaPausa';
import { EscenaReaccionMuro } from './components/EscenaReaccionMuro';
import { EscenaTarjeta } from './components/EscenaTarjeta';
import { EscenaTimeline } from './components/EscenaTimeline';
import { SubtitulosPro } from './components/SubtitulosPro';
import type { Escena, GuionDocumental, PalabraTiempo } from './types';

export const FRAMES_TRANSICION = 12;

export type DocumentalProps = {
  guion: GuionDocumental;
  subtitulos: Record<string, PalabraTiempo[]>;
};

export function framesDeEscena(escena: Escena, fps: number): number {
  const pausa = escena.pausa_despues_segundos ?? 0.3;
  return Math.max(Math.round((escena.duracion_segundos + pausa) * fps), fps);
}

export function framesTotalesConTransiciones(guion: GuionDocumental): number {
  const fps = guion.fps || 30;
  let total = 0;
  guion.escenas.forEach((escena, i) => {
    total += framesDeEscena(escena, fps);
    if (i > 0 && escena.transicion_entrada && escena.transicion_entrada !== 'corte') {
      total -= FRAMES_TRANSICION;
    }
  });
  return Math.max(total, fps);
}

function renderVisual(escena: Escena, indice: number, total: number) {
  switch (escena.tipo) {
    case 'intro_robot':
      return <EscenaIntroRobot escena={escena} />;
    case 'captura_zoom':
      return <EscenaCapturaPro escena={escena} />;
    case 'pausa_comica':
      return <EscenaPausa escena={escena} />;
    case 'timeline':
      return <EscenaTimeline escena={escena} />;
    case 'reaccion_muro':
      return <EscenaReaccionMuro escena={escena} />;
    case 'icono_3d_panel':
      return <EscenaIcono3D escena={escena} />;
    case 'meme_escena':
      return <EscenaMeme escena={escena} />;
    case 'aduana_apk':
      return <EscenaAduanaAPK escena={escena} />;
    case 'multas_dma':
      return <EscenaMultasDMA escena={escena} />;
    case 'fase1_paises':
      return <EscenaFase1Paises escena={escena} />;
    case 'flujo_9_pasos':
      return <EscenaFlujo9Pasos escena={escena} />;
    default:
      return <EscenaTarjeta escena={escena} indice={indice} total={total} />;
  }
}

export const Documental: React.FC<DocumentalProps> = ({ guion, subtitulos }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#07090d' }}>
      {/* Cama musical ambiente oscura, suave y en bucle continuo */}
      <Audio src={staticFile('sfx/musica_ambiente.wav')} loop volume={0.13} />

      <TransitionSeries>
        {guion.escenas.map((escena, idx) => {
          const dur = framesDeEscena(escena, fps);
          const trans = escena.transicion_entrada;

          return (
            <React.Fragment key={escena.id}>
              {idx > 0 && trans === 'fade' ? (
                <TransitionSeries.Transition
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: FRAMES_TRANSICION })}
                />
              ) : null}
              {idx > 0 && trans === 'slide' ? (
                <TransitionSeries.Transition
                  presentation={slide({ direction: 'from-right' })}
                  timing={linearTiming({ durationInFrames: FRAMES_TRANSICION })}
                />
              ) : null}
              <TransitionSeries.Sequence durationInFrames={dur} name={escena.id}>
                <AbsoluteFill>
                  {renderVisual(escena, idx, guion.escenas.length)}
                  {escena.audio ? <Audio src={staticFile(escena.audio)} volume={1.0} /> : null}
                  {escena.sfx_inicio ? (
                    <Audio
                      src={staticFile(escena.sfx_inicio)}
                      volume={
                        escena.tipo === 'pausa_comica' || escena.tipo === 'meme_escena'
                          ? 0.62
                          : 0.36
                      }
                    />
                  ) : null}
                  <SubtitulosPro
                    textoFallback={escena.texto_subtitulo}
                    palabras={subtitulos[escena.id]}
                  />
                </AbsoluteFill>
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      <CapaCinematografica />
    </AbsoluteFill>
  );
};
