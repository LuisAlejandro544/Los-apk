/**
 * Tipos TypeScript del pipeline v4 (Ritmo YouTube + Motion Graphics).
 */

export type TipoEscena =
  | 'intro_robot'
  | 'captura_zoom'
  | 'pausa_comica'
  | 'timeline'
  | 'reaccion_muro'
  | 'icono_3d_panel'
  | 'meme_escena'
  | 'aduana_apk'
  | 'multas_dma'
  | 'fase1_paises'
  | 'flujo_9_pasos'
  | 'tarjeta';

export type EstiloVisual = 'gancho' | 'capitulo' | 'dato' | 'alerta' | 'cierre';
export type TipoTransicion = 'fade' | 'slide' | 'corte';

export interface ResaltadoTexto {
  x: number;
  y: number;
  w: number;
  h: number;
  color?: 'amarillo' | 'rojo' | 'cian';
  inicio_seg: number;
}

export interface StatBadge {
  valor: string;
  etiqueta: string;
  color?: string;
}

export interface CapturaZoom {
  archivo: string;
  ancho_px: number;
  alto_px: number;
  etiqueta_fuente: string;
  referencia?: string;
  foco_y_desde: number;
  foco_y_hasta: number;
  foco_x?: number;
  zoom_desde: number;
  zoom_hasta: number;
  resaltados?: ResaltadoTexto[];
  tinte?: 'neutro' | 'alerta' | 'frio';
  overlay_grafico?: 'billetes_anuncio' | 'barra_stats';
  stats?: StatBadge[];
}

export interface Icono3DConfig {
  archivo: string;
  cifra?: string;
  etiqueta_cifra?: string;
  acento?: string;
}

export interface MemeConfig {
  archivo: string;
  texto_arriba?: string;
  texto_abajo?: string;
  sello?: string;
  color_sello?: string;
  duracion_meme_seg?: number;
  titulo_remate?: string;
  subtitulo_remate?: string;
  dato_clave?: string;
  captura_apoyo?: string;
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
  darth_android?: boolean;
  escudo_agrietado?: boolean;
  texto_subtitulo: string;
  texto_voz?: string;
  audio?: string;
  duracion_segundos: number;
  pausa_despues_segundos?: number;
}

export interface GuionDocumental {
  titulo?: string;
  titulo_video?: string;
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
