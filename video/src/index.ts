/**
 * Punto de entrada obligatorio de Remotion.
 * Registra el componente raíz donde viven las composiciones de vídeo.
 */
import { registerRoot } from 'remotion';
import { RemotionRoot } from './Root';

registerRoot(RemotionRoot);
