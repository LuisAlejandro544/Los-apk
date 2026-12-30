# Edición v3 — Resaltados corregidos, memes/SFX reales, Aptoide, Bruselas y Fase 1

## Cambios principales
- **Memes reales** en `video/public/memes/` (sin IA):
  - `meme_payaso_seguridad.jpg` (Clown Applying Makeup 2×2)
  - `meme_todo_bien_fuego.jpg` (This Is Fine)
  - `meme_esperando_24h.jpg` (Sad Pablo Escobar Waiting)
  - `meme_bruselas_pikachu.jpg` (Surprised Pikachu)
  - `meme_aptoide_spiderman.jpg` (Spider-Man Pointing)
- **Sonidos de memes reales** en `video/public/sfx/` (preservados por `generar_sfx.py`):
  - `sfx_vine_boom.wav`, `sfx_bruh_horn.wav`, `sfx_sad_trombone.wav`, `sfx_scratch.wav`, `sfx_dun_dun_dun.wav`
- **Corrección visual y de resaltados**:
  - `EscenaCapturaPro.tsx`: límites seguros de paneo (`tx`/`ty`) para no recortar el margen izquierdo al hacer zoom y relleno de marcador más ajustado.
  - `EscenaMeme.tsx`: fondo desenfocado oscuro del mismo meme para respetar la proporción original sin recortar.
  - Coordenadas de resaltado verificadas visualmente en las 6 capturas previas y en las 4 capturas nuevas en español.
- **Nuevas escenas cronológicas (100 % en español)**:
  - `10b_aptoide_historia_demanda` (`es_12_aptoide_demanda.jpg` — DiarioBitcoin, 17 abr 2026)
  - `10c_bruselas_dma_multa` (`es_13_bruselas_dma.jpg` — Comisión Europea oficial, IP/26/1670, 23 jul 2026 + fallo TJUE €4.125M)
  - `10d_meme_bruselas_pikachu` (efecto rebote en Bruselas)
  - `10e_aptoide_en_play_2026` (`es_14_aptoide_play.jpg` — Pisapapeles, 10 ago 2026)
  - `10f_meme_aptoide_spiderman` (giro irónico de Aptoide en EE. UU.)
  - `14b_restricciones_brasil_4_paises` (`es_15_paises_fase1.jpg` — Android Developers oficial, 30 sep 2026)
