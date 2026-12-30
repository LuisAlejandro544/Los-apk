# Pipeline de vídeo documental (`rama: vídeo`)

Esta rama contiene **todo el entorno de vídeo** separado de la app principal para mantener el espacio de trabajo ligero y renderizar el documental en la nube usando **GitHub Actions** (ideal para trabajar desde un teléfono sin PC).

## Qué contiene esta rama
- `skills/remotion/`: Skills oficiales de Remotion 4.0.553 (`remotion-best-practices`, `remotion-markup`, `remotion-render`, `remotion-captions`, etc.).
- `video/src/`: Composiciones React + TypeScript de Remotion (`Documental.tsx`, `EscenaTarjeta.tsx`, `Subtitulos.tsx`, `Root.tsx`, `types.ts`).
- `video/data/guion_escenas.json`: Guion estructurado por escenas (`texto_subtitulo` correcto y `texto_voz` fonético).
- `video/data/diccionario_fonetico.json`: Reemplazos automáticos para que siglas y anglicismos suenen bien (estilo Loquendo).
- `video/scripts/generar_voces.py`: Genera voces con **Edge-TTS**, **Kokoro-82M (Apache 2.0)** o detecta audios propios subidos a `video/public/audios/`.
- `.github/workflows/renderizar_documental.yml`: Action manual que instala Node, Python, FFmpeg, genera las voces, mide su duración real con `ffprobe`, renderiza el `.mp4` y lo sube como *artifact* descargable.

## Cómo renderizar el MP4 desde tu teléfono
1. Entra al repositorio en GitHub -> pestaña **Actions**.
2. Selecciona **Renderizar Documental MP4**.
3. Pulsa **Run workflow** y elige la rama **`vídeo`**.
4. Elige:
   - **Motor de voz**: `edge-tts`, `kokoro` o `manual` (si subiste tus `.mp3`/`.wav` de Loquendo a `video/public/audios/`).
   - **Voz**: por ejemplo `es-MX-JorgeNeural` o `es-ES-AlvaroNeural` (para Edge-TTS), o `em_alex` / `ef_dora` (para Kokoro).
   - **Resolución**: `1080p` o `720p`.
5. Cuando termine, descarga el archivo `.mp4` desde la sección **Artifacts**.

## Notas de licencias
- **Remotion 4.0.553**: Gratis para uso individual y equipos de hasta 3 personas (`--license-key=free-license`).
- **Kokoro-82M**: Licencia **Apache 2.0** (sin copyleft ni obligación de dar créditos).
- **FFmpeg**: Usado en el runner de GitHub Actions únicamente para procesar audio/vídeo y exportar el MP4.
- **Loquendo manual**: Si deseas el sonido clásico exacto, sube tus clips nombrados `<id_escena>.mp3` o `.wav` dentro de `video/public/audios/` y selecciona el modo `manual`.
