# Investigación Documental (31 de diciembre de 2026)
## El cierre progresivo de los APKs en Android, por qué Google no dio marcha atrás, ¿sirve Shizuku?, y el stack de vídeo + voces para YouTube

> **Fecha de corte de la investigación:** 30 de diciembre de 2026 (justo antes de la expansión global anunciada para enero de 2027).

---

## 1. Cronología real: ¿qué pasó exactamente en 2025 y 2026?

Primero, una precisión clave para que el documental tenga credibilidad y no caiga en clickbait falso: **Google no "prohibió" técnicamente los APKs por completo**, sino que lanzó el programa **Android Developer Verification** (Verificación de Desarrolladores de Android). En la práctica, esto cambia por completo las reglas para instalar apps fuera de tiendas oficiales en dispositivos Android certificados.

### Línea de tiempo verificada
- **Octubre de 2025:** Google abre el registro anticipado para que desarrolladores prueben el nuevo sistema de verificación que vincula **identidad legal real + nombre del paquete (`package name`) + llave de firma (`signing key`)**.
- **Marzo de 2026:** Se abre el registro global para todos los desarrolladores.
  - Cuenta estándar (organizaciones o individuos): pago único de registro (~$25 USD), identificación oficial (DNI/pasaporte) o número D-U-N-S para empresas.
  - Cuenta de **"distribución limitada"** (*limited distribution*): gratuita, pensada para estudiantes y hobbyists, sin exigir identificación gubernamental, pero con un límite estricto de dispositivos autorizados (hasta 50 dispositivos).
  - En paralelo, Google publica los detalles del llamado **"Flujo Avanzado" (*Advanced Flow*)** para usuarios expertos que quieran instalar apps sin verificar.
- **Agosto de 2026:** Google despliega las APIs de verificación, habilita las cuentas de distribución limitada y prepara la arquitectura del flujo avanzado.
- **30 de septiembre de 2026 (Fase 1 en vivo):** Entra en vigor la verificación obligatoria en **Brasil, Indonesia, Singapur y Tailandia** para dispositivos certificados con Android 8 o superior (API 26+) en las principales tiendas participantes:
  - Google Play
  - Samsung Galaxy Store
  - Xiaomi GetApps
  - OPPO App Market (OPlus)
  - vivo V-Appstore
  - HONOR App Market
  - Transsion Palm Store
  - *(Matiz importante)*: En esta primera oleada regional, la instalación directa de APKs crudos (*sideloading* fuera de esas tiendas) no fue bloqueada de golpe.
- **Enero de 2027 en adelante (Fase Global):** Comienza el despliegue mundial progresivo a todos los países y a todas las demás fuentes de instalación (incluyendo tiendas de terceros y descargas directas de APKs desde el navegador) en dispositivos certificados.

### ¿Qué pasa si intentas instalar un APK sin verificar? (El "Advanced Flow")
Google no pone un bloqueo imposible, pero mete **fricción intencional** diseñada para frenar estafas telefónicas e ingeniería social:
1. Activar manualmente las **Opciones de desarrollador**.
2. Aceptar advertencias legales y autenticación de pantalla (bloqueo/huella/PIN) diseñadas contra coerción.
3. Esperar un **periodo obligatorio de 24 horas** (cuenta regresiva de seguridad) y reiniciar el equipo antes de habilitar la instalación de apps de desarrolladores no verificados.
4. Elegir si permitirlo por un tiempo limitado (ej. 7 días) o de forma indefinida, con advertencias persistentes al instalar/actualizar.
5. **Excepción clave:** Las instalaciones realizadas vía **ADB** (*Android Debug Bridge*) saltan el flujo gráfico de verificación.

### La reacción de la comunidad: F-Droid y "Keep Android Open"
- **F-Droid y el conflicto de llaves:** F-Droid compila muchísimas apps desde el código fuente y las firma con **sus propias llaves**, no con las del desarrollador original. Como esos pares `paquete -> llave` no están registrados a nombre de una empresa o persona verificada en la base de datos de Google, los APKs de F-Droid caen como "no verificados".
- **F-Droid 2.0:** Aunque en 2026 F-Droid lanzó su reescritura 2.0 (Kotlin + Jetpack Compose), el cuello de botella sigue siendo a nivel del sistema operativo de Google.
- **Campaña *Keep Android Open*:** Junto a decenas de organizaciones (60–70+ firmantes) y peticiones en Change.org, publicaron cartas abiertas calificando la medida como una "amenaza existencial" para las tiendas alternativas, el software libre y los desarrolladores anónimos o independientes.
- **Unión Europea y el DMA (*Digital Markets Act*):** Grupos de derechos digitales impulsaron consultas públicas (*Calls for Evidence*) ante la Comisión Europea para evaluar si obligar a tiendas de terceros a registrarse en la base central de Google viola las reglas antimonopolio de la DMA.

---

## 2. ¿Por qué Google NO dio marcha atrás?

A pesar de las protestas, las cartas abiertas y la presión regulatoria, Google mantuvo el núcleo de su plan por cuatro razones estratégicas concretas:

1. **La crisis real de estafas financieras y malware:** En regiones como Brasil y el sudeste asiático (no es casualidad que fueran los primeros países el 30 de septiembre de 2026), los fraudes bancarios mediante APKs maliciosos instalados por llamada telefónica se dispararon. Con desarrolladores anónimos, si Google bloquea un paquete hoy, el atacante publica otro mañana. Exigir identidad real eleva el costo y la trazabilidad del delito.
2. **Escudo legal y regulatorio (especialmente ante la UE/DMA):** Mientras Epic Games y reguladores obligan a abrir Android a tiendas de terceros, los gobiernos también exigen proteger al consumidor contra estafas. Al aplicar la misma verificación "estilo control de aeropuerto" a **su propia Play Store** y a tiendas de socios (Samsung, Xiaomi, etc.), Google puede argumentar ante jueces y reguladores que **no bloquea competidores**, solo verifica identidades por seguridad.
3. **Erosión controlada ("solo en Android certificado"):** Google tolera el ruido de los usuarios avanzados, hobbyists y comunidades open source porque representan un porcentaje pequeño comparado con el riesgo de que Android siga teniendo reputación de "sistema lleno de virus". Además, como dejan la salida técnica por ADB y el *Advanced Flow*, legalmente pueden sostener que *"el sideloading no murió"*.
4. **Consolidación del "jardín vallado" (*walled garden*):** Históricamente Android competía siendo el opuesto a iOS; hoy ambas plataformas convergen en modelos controlados. El registro obligatorio (y el filtro de $25 USD o cuenta limitada a 50 equipos) le devuelve a Google visibilidad centralizada sobre qué corre en los teléfonos certificados de todo el planeta.

> **Ángulo narrativo ideal para el documental:** El verdadero debate no es *"¿quiere Google protegernos?"* sino **"¿quién decide en qué puedes confiar en un teléfono que tú pagaste?"**.

---

## 3. ¿Shizuku ayuda? Análisis técnico honesto (sin humo)

Esta es la pregunta más importante para la audiencia técnica de Android (especialmente usuarios que **solo tienen teléfono y no PC**).

### Cómo funciona Shizuku
- Shizuku utiliza la **Depuración inalámbrica (*Wireless Debugging*)** integrada en Android para crear un puente local con permisos de **shell / ADB (`uid 2000`)**, sin necesitar PC ni *root*.
- Desde ahí, le presta ese permiso elevado a otras apps autorizadas.

### Lo que Shizuku SÍ puede hacer
1. **Instalar APKs saltando el instalador gráfico y sus restricciones:** Combinado con instaladores compatibles con Shizuku (como *Install with Options* o *InstallerX Revived*), la instalación se enruta como una instalación de shell/ADB. Eso permite:
   - Evitar bloqueos de versión mínima de SDK (*targetSdk*).
   - Hacer *downgrades* de versión y manejar *split APKs* / bundles.
   - Saltar la fricción del flujo gráfico de verificación (como el contador de 24 horas o avisos de *Play Protect* en pantalla).
2. **Desactivar banderas globales de verificación desde una terminal con Shizuku** (ej. *aShell*):
   ```bash
   settings put global package_verifier_enable 0
   settings put global verifier_verify_adb_installs 0
   ```
3. **Gestionar o inhabilitar componentes de verificación del sistema:** Usando herramientas de gestión de paquetes vía Shizuku (como *Canta*), usuarios avanzados buscan inhabilitar el paquete verificador (`com.google.android.verifier`), e incluso se ha documentado en la comunidad el truco de un APK *placeholder* de versión alta para impedir que se reactive silenciosamente.

### Lo que Shizuku NO garantiza (y sus riesgos reales)
- **No es magia inmune a futuras actualizaciones:** Al no ser *root*, Shizuku depende de lo que Google permita en el nivel `shell (uid 2000)` y en las **Opciones de desarrollador / Depuración inalámbrica**.
- **Fricción con Play Protect:** Como Shizuku pide privilegios altos y muchas herramientas de su ecosistema se descargan desde GitHub/F-Droid, los binarios no verificados de esas propias herramientas pueden ser marcados como riesgo por Play Protect.
- **No sirve para el usuario promedio:** El objetivo de la fricción no es detener a quien sabe emparejar por Wi-Fi y usar *Install with Options*, sino matar la distribución masiva fácil fuera de Play Store. Para los usuarios comunes que solo quieren bajar un APK y darle "Instalar", Shizuku sigue siendo demasiado técnico.
- **Cambios de política en 2027:** Durante la expansión global de 2027, Google podría endurecer qué banderas globales respeta `com.google.android.verifier` o el *PackageInstaller* incluso desde ADB/shell en futuras versiones mayores.
- **Riesgo de deshabilitar verificadores a ciegas:** Quitar o engañar `com.google.android.verifier` también elimina protecciones contra apps genuinamente maliciosas; en el documental conviene dejar claro el riesgo para la audiencia.

---

## 4. Stack propuesto para producir el documental (pensado para trabajar SIN PC)

Como no tienes PC y solo usas teléfono, el mejor enfoque de "IA editando vídeo" es **Vídeo como Código + Render en la Nube**. Así no dependes de un editor pesado en el móvil ni de hardware local.

### Arquitectura recomendada (100% automatizable en la nube)

| Capa | Herramienta | Licencia / Costo | Por qué nos sirve |
| --- | --- | --- | --- |
| **Motor de vídeo y animaciones** | **Remotion** (React + TypeScript) *(alternativa: Motion Canvas)* | **Remotion:** Gratis para individuos y equipos de hasta 3 personas (source-available, no copyleft). **Motion Canvas:** MIT (totalmente permisiva). | Permite programar escenas estilo documental (línea de tiempo animada, tarjetas de citas, mockups de alertas, zooms suaves, subtítulos dinámicos sincronizados al frame). |
| **Procesamiento de audio/vídeo** | **FFmpeg** (en servidor/GitHub Actions) | Estándar de la industria (usar builds LGPL si no quieres obligaciones GPL en distribución propia; para renderizar un MP4 de YouTube no te obliga a liberar tu proyecto). | Une pistas de voz, música de fondo, efectos de sonido (SFX), mezcla de volumen y exporta el `.mp4` final en 1080p H.264 listo para YouTube. |
| **Renderizado sin PC** | **GitHub Actions** | Gratis en repositorios públicos (y minutos gratis mensuales en privados). | Compila y renderiza el `.mp4` en servidores en la nube y te deja el vídeo listo para descargar como *artifact* directo al teléfono. |
| **Guion, escenas y datos** | Archivo estructurado JSON (`guion_escenas.json`) + vista previa web | Propio | Desde aquí mismo en React podemos crear una interfaz con **múltiples pantallas** (Guion, Escenas, Línea de Tiempo, Prueba de Voces, Exportación para GitHub Actions) y previsualizar antes de renderizar. |

> **Nota de flujo práctico:** Como estamos en un entorno web, puedes editar el guion, ajustar los tiempos, revisar la animación frame por frame desde el móvil y disparar el render final en GitHub Actions para bajar el MP4 directo a tu teléfono y subirlo a YouTube.

---

## 5. Voces para el vídeo: Loquendo clásico y alternativas modernas

### Opción A: El estilo clásico "Loquendo" (Jorge, Carlos, Diego, Juan)
- **La magia nostálgica:** El ritmo seco y robótico de Loquendo es icónico en YouTube hispano para documentales tech, tops y humor irónico.
- **El truco de "escribir mal a propósito" (diccionario fonético):** Como los motores clásicos leen literal, conviene tener **dos textos separados en nuestro JSON**:
  1. `texto_subtitulo`: cómo se ve escrito correctamente en pantalla.
  2. `texto_voz`: cómo se escribe "mal" para que la voz lo pronuncie bien.
  - Ejemplos rápidos:
    - `APK` → `a pe ka` (o `a pê kâ`, según el motor)
    - `ADB` → `a de be`
    - `Shizuku` → `shi su ku`
    - `Sideloading` → `said lou ding`
    - `Google` → `gúgol`
    - `Play Protect` → `plei protéct`
    - `F-Droid` → `efe droid`
    - `YouTube` → `yútub`
    - `DMA` → `de eme a`
    - `API` → `ei pi ai` (o `a pi`, según preferencia)
    - *Pausas dramáticas:* usar comas, puntos suspensivos o espacios extra en lugar de solo depender de la puntuación normal.
- **Advertencias importantes (sinceras):**
  - Las voces originales de Loquendo / Nuance / Vocalizer son software propietario con derechos de autor; conseguir sus ejecutables hoy suele ser engorroso sin PC y algunas versiones viejas tienen licencias comerciales restrictivas.
  - YouTube a veces penaliza la monetización en canales nuevos si detecta voz sintética muy monótona **sin** valor visual/edición original (con buena edición documental, gráficos, música y ritmo se reduce mucho ese riesgo, pero es clave saberlo).

### Opción B: Alternativas gratuitas, automatizables y de mejor licencia para YouTube

| Opción | Licencia / Acceso | Voces en español | ¿Funciona en GitHub Actions? | Ideal para... |
| --- | --- | --- | --- | --- |
| **Edge-TTS** | Librería open-source (consume voces neuronales gratuitas de Microsoft Edge, sin API key) | Muy buenas (ej. `es-MX-JorgeNeural`, `es-ES-AlvaroNeural`, `es-MX-DaliaNeural`). | **Sí**, súper fácil con Python en el mismo Action antes de Remotion. | Narrador serio de documental con ritmo fluido y casi cero riesgo de sonar "robot roto". |
| **Kokoro TTS (`Kokoro-82M`)** | **Apache 2.0** (sin límites de equipo, comercial gratis, **no exige créditos ni copyleft**) | Voces ligeras incluidas (`em_alex`, `ef_dora`, `em_santa`). | **Sí**, corre incluso en CPU en la nube porque solo pesa 82M parámetros. | Máxima independencia legal/técnica y generación totalmente local en el runner. |
| **Gemini TTS / ElevenLabs** | Servicios en la nube con API (ElevenLabs tiene plan gratis limitado; Gemini API usa `GEMINI_API_KEY` en servidor) | Muy expresivas, permiten dirección de tono dramático o narrador de suspenso. | **Sí**, vía script de servidor con variable de entorno segura. | Si quieres un acabado ultra profesional de documental. |
| **Loquendo desde app en tu teléfono + subir `.mp3/.wav`** | Depende de la app/voz que tú uses en tu móvil | **Jorge / Carlos** clásico exacto. | **Sí:** subes los audios grabados por frase/escena y el Action los sincroniza automáticamente con subtítulos y animaciones. | La opción más fiel si quieres sí o sí el Loquendo real con tus trucos de escritura fonética. |

**Mi recomendación híbrida para un documental épico de fin de año:**
- Si quieres **100% automatizado hoy mismo desde GitHub Actions**: usar **Edge-TTS (`es-MX-JorgeNeural` o `es-ES-AlvaroNeural`)** para la narración principal y/o **Kokoro (Apache 2.0)** como respaldo limpio.
- Si quieres el **sello personal Loquendo clásico**: combinar el sistema de **`texto_subtitulo` + `texto_voz`** (con diccionario fonético editable) para que puedas pegar o subir tus audios clásicos de Loquendo y que la IA/código se encargue de todo el montaje visual, transiciones, efectos de sonido y subtítulos.

---

## 6. Estructura sugerida para el documental (31 de diciembre de 2026)

Una estructura pensada para retención en YouTube (8 a 14 minutos aprox.):

1. **Gancho (0:00 – 0:45):** *"Hoy termina 2026… y en enero de 2027 cambia para siempre cómo instalas un APK en Android."*
2. **Capítulo 1 — Lo que realmente pasó en 2025–2026:** Del anuncio a la Fase 1 (30 de septiembre de 2026: Brasil, Indonesia, Singapur y Tailandia) hasta el despliegue global de enero 2027. Aclarar el mito vs la realidad ("no es prohibir APKs, es exigir pasaporte a cada app").
3. **Capítulo 2 — El "Flujo Avanzado" de las 24 horas y el golpe a F-Droid:** Cómo funciona la fricción intencional, por qué choca con las llaves propias de F-Droid y qué pidió *Keep Android Open* / la UE (DMA).
4. **Capítulo 3 — Por qué Google NO se echó para atrás:** Fraudes bancarios reales + defensa legal antimonopolio + la convergencia hacia el ecosistema cerrado.
5. **Capítulo 4 — ¿Shizuku nos salva?:** Demostración/explicación de *Wireless Debugging*, *Install with Options*, las banderas `package_verifier_enable` / `verifier_verify_adb_installs`, y la verdad incómoda sobre lo que NO resuelve.
6. **Cierre — Qué significa esto para 2027:** Reflexión final de fin de año sobre la propiedad de nuestro hardware y el futuro del software libre y las APKs fuera de tiendas oficiales.

---

## 7. Fuentes consultadas
- Documentación y anuncios oficiales de Android Developers (*Android Developer Verification*, septiembre 2026 / expansión enero 2027, cuentas *limited distribution* y *advanced flow*).
- Cobertura técnica de *Android Central*, *Android Authority*, *GadgetHacks*, *The New Stack*, *Code2Native* y *PCMag* (2026).
- Documentación comunitaria de **Keep Android Open** (`keepandroidopen.org`), **F-Droid**, y consultas del **DMA** en la Unión Europea (*European Pirates*).
- Discusiones técnicas de la comunidad sobre **Shizuku**, *Install with Options*, *Canta* y `com.google.android.verifier`.
- Documentación de licencias de **Remotion** (`remotion.dev`) y **Kokoro-82M** (Apache 2.0 en Hugging Face).
