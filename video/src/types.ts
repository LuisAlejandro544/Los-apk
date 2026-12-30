/**
 * Tipos e interfaces TypeScript del documental.
 * Permiten mantener sincronizados el guion JSON, las capturas web con scroll suave,
 * los audios generados y las composiciones visuales en Remotion.
 */

export type EstiloVisual = 'gancho' | 'capitulo' | 'dato' | 'alerta' | 'cierre';

export interface CapturaWeb {
  /** Ruta relativa dentro de video/public/ (ej. "capturas/captura_01_anuncio_2025.jpg"). */
  archivo: string;
  /** Etiqueta editorial de la fuente mostrada en la barra superior de la captura. */
  etiqueta_fuente: string;
  /** URL o referencia corta mostrada en el visor documental. */
  referencia?: string;
  /** Posición vertical inicial del scroll (0 = arriba del todo, 1 = abajo del todo). */
  scroll_desde: number;
  /** Posición vertical final del scroll (0 = arriba del todo, 1 = abajo del todo). */
  scroll_hasta: number;
  /** Factor de zoom inicial opcional para dar movimiento sutil tipo documental. */
  zoom_desde?: number;
  /** Factor de zoom final opcional. */
  zoom_hasta?: number;
}

export interface Escena {
  /** Identificador único usado también para nombrar el archivo de audio (ej. "01_saludo.mp3"). */
  id: string;
  /** Etiqueta superior de capítulo (ej. "CAPÍTULO 1 · AGOSTO DE 2025"). */
  capitulo: string;
  /** Título principal de la escena. */
  titulo: string;
  /** Subtítulo corto opcional para reforzar contexto. */
  subtitulo?: string;
  /** Lista opcional de puntos clave animados en pantalla. */
  puntos?: string[];
  /** Tipo visual que define la paleta de acento y layout de la escena. */
  estilo: EstiloVisual;
  /** Captura web real opcional que se desplaza suavemente hacia abajo mientras se narra. */
  captura?: CapturaWeb;
  /** Texto exacto mostrado en los subtítulos (ortografía correcta). */
  texto_subtitulo: string;
  /** Texto ajustado fonéticamente para motores TTS/Loquendo (opcional; si falta, usa texto_subtitulo). */
  texto_voz?: string;
  /** Ruta relativa dentro de video/public/ al audio de narración generado o subido. */
  audio?: string;
  /** Duración de la escena en segundos (recalculada automáticamente desde ffprobe). */
  duracion_segundos: number;
  /** Pausa adicional en segundos tras terminar el audio antes de cambiar de escena. */
  pausa_despues_segundos?: number;
}

export interface GuionDocumental {
  titulo_video: string;
  fps: number;
  ancho: number;
  alto: number;
  escenas: Escena[];
}
