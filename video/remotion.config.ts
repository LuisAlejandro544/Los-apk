/**
 * Configuración global de Remotion para el documental.
 * Define el formato de imagen de fotogramas y opciones seguras de renderizado.
 */
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
