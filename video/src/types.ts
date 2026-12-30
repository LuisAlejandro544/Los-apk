/**
 * Tipos TypeScript del pipeline v3 (Checkpoint 1 + 2: Flujo Avanzado).
 * Incluye escenas de captura con zoom en español, pausa cómica, íconos 3D y memes.
 */
export type TipoEscena =
  | 'intro_robot'
  | 'captura_zoom'
  | 'pausa_comica'
  | 'timeline'
  | 'reaccion_muro'
  | 'icono_3d_panel'
  | 'meme_escena'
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
  /** Zoom final (ej. 1.5 = acercamiento directo al titular/párrafo). */
  zoom_hasta: number;
  /** Zonas exactas que se subrayan con efecto marcador durante la escena. */
  resaltados?: ResaltadoTexto[];
  /** Tinte cálido/frío opcional para variar el ritmo visual. */
  tinte?: 'neutro' | 'alerta' | 'frio';
}

export interface Icono3DConfig {
  /** Ruta relativa en video/public/arte/. */
  archivo: string;
  /** Cifra o sello visual gigante junto al ícono 3D (ej. "50×", "9 pasos", "24h"). */
  cifra?: string;
  /** Texto corto debajo de la cifra. */
  etiqueta_cifra?: string;
  /** Color de acento hexadecimal. */
  acento?: string;
}

export interface MemeConfig {
  /** Ruta relativa en video/public/memes/. */
  archivo: string;
  /** Texto cómico superior (estilo meme de YouTube). */
  texto_arriba?: string;
  /** Texto cómico inferior sobre el remate visual. */
  texto_abajo?: string;
  /** Sello inclinado tipo sticker (ej. "PLAY STORE VIP", "MODO 24H"). */
  sello?: string;
  /** Color del sello. */
  color_sello?: string;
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
  transicion_entrada?: TipoTransicion;
  sfx_inicio?: string;
  imagen_fondo?: string;
  captura?: CapturaZoom;
  icono3d?: Icono3DConfig;
  meme?: MemeConfig;
  frase_pausa?: string;
  hitos?: HitoTimeline[];
  citas?: CitaReaccion[];
  texto_subtitulo: string;
  texto_voz?: string;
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
