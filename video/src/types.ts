/**
 * Tipos TypeScript del pipeline v2 estilo documental profesional de YouTube.
 */

export type TipoEscena =
  | 'intro_robot'
  | 'captura_zoom'
  | 'pausa_comica'
  | 'timeline'
  | 'reaccion_muro'
  | 'tarjeta';

export type EstiloVisual = 'gancho' | 'capitulo' | 'dato' | 'alerta' | 'cierre';
export type TipoTransicion = 'fade' | 'slide' | 'corte';

export interface ResaltadoTexto {
  /** Posiciones normalizadas (0..1) respecto a la captura original. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Color de marcador ("amarillo" | "rojo" | "cian"). */
  color?: 'amarillo' | 'rojo' | 'cian';
  /** Segundo relativo dentro de la escena en que inicia el subrayado. */
  inicio_seg: number;
}

export interface CapturaZoom {
  /** Ruta relativa en video/public/. */
  archivo: string;
  /** Ancho natural en píxeles de la captura para calcular el aspecto exacto. */
  ancho_px: number;
  /** Alto natural en píxeles de la captura. */
  alto_px: number;
  /** Etiqueta discreta de la fuente editorial. */
  etiqueta_fuente: string;
  /** URL corta o referencia. */
  referencia?: string;
  /** Coordenada vertical normalizada (0..1) de inicio del encuadre. */
  foco_y_desde: number;
  /** Coordenada vertical normalizada (0..1) de destino del encuadre. */
  foco_y_hasta: number;
  /** Coordenada horizontal normalizada (0..1) del centro de zoom. */
  foco_x?: number;
  /** Zoom inicial (ej. 1.0 = página ancha). */
  zoom_desde: number;
  /** Zoom final (ej. 1.85 = acercamiento directo al párrafo). */
  zoom_hasta: number;
  /** Zonas exactas que se subrayan con efecto marcador durante la escena. */
  resaltados?: ResaltadoTexto[];
  /** Tinte cálido/frío opcional para variar el ritmo visual. */
  tinte?: 'neutro' | 'alerta' | 'frio';
}

export interface HitoTimeline {
  fecha: string;
  titulo: string;
  detalle: string;
  activo?: boolean;
}

export interface CitaReaccion {
  autor: string;
  rol: string;
  frase: string;
  acento: string;
  /** Segundo relativo en que entra la tarjeta. */
  inicio_seg: number;
}

export interface Escena {
  id: string;
  tipo: TipoEscena;
  capitulo: string;
  titulo: string;
  subtitulo?: string;
  puntos?: string[];
  estilo: EstiloVisual;
  /** Transición desde la escena anterior (se omite en la primera). */
  transicion_entrada?: TipoTransicion;
  /** Efecto de sonido opcional al iniciar la escena (ruta en public/sfx/). */
  sfx_inicio?: string;
  /** Arte de fondo opcional (para intro_robot). */
  imagen_fondo?: string;
  /** Datos para captura_zoom o pausa_comica. */
  captura?: CapturaZoom;
  /** Texto de remate para escena de pausa cómica. */
  frase_pausa?: string;
  /** Datos para escena timeline. */
  hitos?: HitoTimeline[];
  /** Datos para muro de reacciones. */
  citas?: CitaReaccion[];
  /** Texto limpio para subtítulos. */
  texto_subtitulo: string;
  /** Texto fonético para Edge-TTS / Loquendo. */
  texto_voz?: string;
  /** Ruta relativa del audio generado en video/public/. */
  audio?: string;
  duracion_segundos: number;
  pausa_despues_segundos?: number;
}

export interface GuionDocumental {
  titulo_video: string;
  fps: number;
  ancho: number;
  alto: number;
  escenas: Escena[];
}

export interface PalabraTiempo {
  texto: string;
  inicio_ms: number;
  fin_ms: number;
}
