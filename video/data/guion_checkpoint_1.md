# Guion — Checkpoint 1 (Prólogo + El primer anuncio de Google en 2025)

- **Voz configurada:** Edge-TTS (`es-MX-JorgeNeural`, ritmo estilo Loquendo documental clásico)
- **Efecto visual:** Capturas reales tomadas con `playwright-cli` + desplazamiento vertical suave (`EscenaCaptura.tsx`) + subtítulos legibles encima.
- **Duración estimada total:** ~1 min 38 seg (antes de ajustar al tiempo exacto devuelto por `ffprobe`).

---

### Escena 01 — Saludo (`01_saludo`)
- **Visual:** Tarjeta editorial de apertura (`gancho`).
- **Subtítulo:** "Ante todo, feliz Nochebuena si estás viendo esto en Año Viejo, o feliz Año Nuevo si ya pasó el primero de enero. Hoy te cuento, desde el principio, todo lo que pasó con los APKs en Android."
- **Texto voz (fonético):** "Ante todo... feliz noche buena si estás viendo esto en año viejo, o feliz año nuevo si ya pasó el primero de enero. Hoy te cuento, desde el principio, todo lo que pasó con los a pe kás en ándroid."

### Escena 02 — El día en que empezó todo (`02_el_primer_anuncio`)
- **Visual:** Scroll suave `0% -> 16%` sobre `captura_01_anuncio_2025.jpg` (Blog oficial de Android Developers, 25 de agosto de 2025).
- **Subtítulo:** "Para entender por qué hoy estamos así, hay que volver al 25 de agosto de 2025. Ese día, Suzanne Frey publicó en el blog oficial un artículo llamado: Una nueva capa de seguridad para dispositivos Android certificados."

### Escena 03 — "50 veces más malware" y el aeropuerto (`03_excusa_50x_y_aeropuerto`)
- **Visual:** Scroll suave `16% -> 34%` sobre `captura_01_anuncio_2025.jpg`.
- **Subtítulo:** "Su argumento principal fue directo: aseguraron haber encontrado más de 50 veces más malware en apps descargadas de internet que en Google Play. Y lo vendieron como revisar el documento en un aeropuerto: verificar quién eres, no revisar tu maleta."

### Escena 04 — Consola aparte y la frase de la polémica (`04_apoyos_y_promesa`)
- **Visual:** Scroll suave `34% -> 56%` sobre `captura_01_anuncio_2025.jpg`.
- **Subtítulo:** "También presumieron apoyo de bancos de Brasil y gobiernos de Indonesia y Tailandia. Prometieron una consola nueva para quien publica fuera de Play Store, cuentas para estudiantes y hobbyists, y aseguraron que el sideloading tendría la misma libertad."

### Escena 05 — La hoja de ruta que nos prometieron (`05_cronologia_original`)
- **Visual:** Scroll suave `56% -> 72%` sobre `captura_01_anuncio_2025.jpg` (sección *Timeline*).
- **Subtítulo:** "Ese mismo día dejaron marcada la hoja de ruta: octubre de 2025 para acceso anticipado, marzo de 2026 abierto a todos, septiembre de 2026 en Brasil, Indonesia, Singapur y Tailandia, y 2027 para el resto del planeta."

### Escena 06 — Cómo terminó plasmado en la web oficial (`06_portal_oficial`)
- **Visual:** Scroll suave `0% -> 42%` sobre `captura_02_portal_2026.jpg` (`developer.android.com/developer-verification`).
- **Subtítulo:** "Hoy, en el portal oficial de verificación, esa idea ya está estructurada en dos caminos: Play Console o la consola externa de Android, con el calendario apuntando directo al salto global de 2027."

### Escena 07 — Pero la comunidad no se lo creyó (`07_reaccion_comunidad`)
- **Visual:** Scroll suave `0% -> 32%` sobre `captura_03_reaccion_comunidad.jpg` (`keepandroidopen.org`).
- **Subtítulo:** "En cuestión de semanas, desarrolladores independientes y proyectos open source encendieron las alarmas. Para ellos, pedir identidad oficial y llave registrada no era solo un control de seguridad: era cambiar las reglas de Android para siempre."

### Escena 08 — Cierre del Checkpoint 1 (`08_cierre_checkpoint_1`)
- **Visual:** Tarjeta editorial de cierre (`cierre`) dando paso al Checkpoint 2.
- **Subtítulo:** "Y así fue como todo arrancó en agosto de 2025. En la siguiente parte veremos qué pasó en 2026, por qué Google no dio marcha atrás y si Shizuku realmente sirve."

---

## Cómo probar este Checkpoint 1 desde tu teléfono
1. Entra a **Actions** -> **Renderizar Documental MP4** -> **Run workflow**.
2. Selecciona la rama **`vídeo`**.
3. Deja **`edge-tts`** y **`es-MX-JorgeNeural`** (o prueba `es-ES-AlvaroNeural` si prefieres acento de España) y elige `720p` para una prueba rápida o `1080p` para calidad final.
4. Descarga el `.mp4` desde **Artifacts**.
