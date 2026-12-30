#!/usr/bin/env python3
"""
Generador modular v3 de narración y subtítulos sincronizados palabra por palabra.
- Soporta Edge-TTS (con eventos reales WordBoundary para subtítulos tipo YouTube pro),
  Kokoro-82M (Apache 2.0) y audios manuales (Loquendo clásico).
- Soporta diccionario_fonetico.json tanto en formato plano como bajo la clave "reemplazos".
- Alinea texto_subtitulo con palabras_tts usando SequenceMatcher + expansión fonética
  para evitar desfase cuando el número de palabras difiere (siglas, cifras, anglicismos).
- Mide la duración real con ffprobe y actualiza video/data/guion_escenas.json.
- Guarda tiempos exactos por palabra en video/data/subtitulos_tiempos.json.
"""

from __future__ import annotations

import argparse
import asyncio
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
GUION_PATH = BASE_DIR / "data" / "guion_escenas.json"
DICC_PATH = BASE_DIR / "data" / "diccionario_fonetico.json"
SUBS_PATH = BASE_DIR / "data" / "subtitulos_tiempos.json"
AUDIOS_DIR = BASE_DIR / "public" / "audios"


def cargar_json(ruta: Path) -> dict:
    with ruta.open("r", encoding="utf-8") as archivo:
        return json.load(archivo)


def guardar_json(ruta: Path, datos: dict) -> None:
    with ruta.open("w", encoding="utf-8") as archivo:
        json.dump(datos, archivo, ensure_ascii=False, indent=2)
        archivo.write("\n")


def cargar_diccionario(ruta: Path) -> dict[str, str]:
    """Acepta tanto {"reemplazos": {...}} como un diccionario plano {...}."""
    datos = cargar_json(ruta)
    if isinstance(datos, dict) and isinstance(datos.get("reemplazos"), dict):
        return {str(k): str(v) for k, v in datos["reemplazos"].items()}
    if isinstance(datos, dict):
        return {str(k): str(v) for k, v in datos.items() if isinstance(v, str)}
    return {}


def aplicar_diccionario(texto: str, reemplazos: dict[str, str]) -> str:
    resultado = texto
    for clave in sorted(reemplazos.keys(), key=len, reverse=True):
        valor = reemplazos[clave]
        patron = re.compile(rf"\b{re.escape(clave)}\b")
        resultado = patron.sub(valor, resultado)
    return resultado


def _normalizar_token(texto: str) -> str:
    """Normaliza a minúsculas sin tildes ni puntuación para comparar anclas."""
    nfkd = unicodedata.normalize("NFKD", texto.lower())
    sin_tildes = "".join(c for c in nfkd if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "", sin_tildes)


def _expandir_subtitulo_con_diccionario(
    tokens: list[str],
    diccionario: dict[str, str],
) -> tuple[list[str], list[int]]:
    """
    Convierte tokens de texto_subtitulo en palabras fonéticas normalizadas,
    recordando a qué índice de token original pertenece cada palabra expandida.
    """
    # Preparar entradas del diccionario ordenadas de mayor a menor número de palabras
    entradas: list[tuple[list[str], list[str]]] = []
    for k, v in diccionario.items():
        k_norm = [_normalizar_token(w) for w in k.split()]
        k_norm = [w for w in k_norm if w]
        v_norm = [_normalizar_token(w) for w in v.split()]
        v_norm = [w for w in v_norm if w]
        if k_norm and v_norm:
            entradas.append((k_norm, v_norm))
    entradas.sort(key=lambda pair: len(pair[0]), reverse=True)

    tokens_norm = [_normalizar_token(t) for t in tokens]
    exp_words: list[str] = []
    exp_owner: list[int] = []

    i = 0
    n = len(tokens)
    while i < n:
        matched = False
        for k_norm, v_norm in entradas:
            L = len(k_norm)
            if i + L <= n and tokens_norm[i : i + L] == k_norm:
                # Distribuir palabras expandidas entre los tokens originales que cubre la clave
                for pos, w in enumerate(v_norm):
                    owner_offset = min(L - 1, (pos * L) // len(v_norm))
                    exp_words.append(w)
                    exp_owner.append(i + owner_offset)
                i += L
                matched = True
                break
        if not matched:
            w = tokens_norm[i]
            # Si un token tiene sub-palabras separadas por guion o barra (ej. "2014–2026")
            partes = [_normalizar_token(p) for p in re.split(r"[\-–—/]+", tokens[i])]
            partes = [p for p in partes if p]
            if len(partes) > 1:
                for p in partes:
                    exp_words.append(p)
                    exp_owner.append(i)
            else:
                exp_words.append(w)
                exp_owner.append(i)
            i += 1

    return exp_words, exp_owner


def obtener_duracion_segundos(ruta_audio: Path) -> float:
    comando = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(ruta_audio),
    ]
    salida = subprocess.check_output(comando, text=True).strip()
    return round(float(salida), 3)


def alinear_subtitulo_con_tiempos(
    texto_subtitulo: str,
    palabras_tts: list[dict],
    duracion_ms: int,
    diccionario: dict[str, str] | None = None,
) -> list[dict]:
    """
    Mapea las palabras limpias de texto_subtitulo (con ortografía correcta)
    a los tiempos reales de WordBoundary del narrador usando anclas por SequenceMatcher.
    """
    tokens = texto_subtitulo.split()
    if not tokens:
        return []

    dicc = diccionario or {}

    # Caso ideal: coincidencia exacta 1 a 1
    if palabras_tts and len(tokens) == len(palabras_tts):
        return [
            {
                "texto": tok,
                "inicio_ms": int(p["inicio_ms"]),
                "fin_ms": int(p["fin_ms"]),
            }
            for tok, p in zip(tokens, palabras_tts)
        ]

    # Sin marcas WordBoundary: fallback proporcional
    if not palabras_tts:
        inicio_total = 0
        fin_total = max(duracion_ms, 500)
        rango = max(fin_total - inicio_total, 400)
        pesos = [
            max(len(t), 2) + (3 if t.endswith((".", ",", ";", ":", "!", "?")) else 0)
            for t in tokens
        ]
        suma_pesos = sum(pesos)
        cursor = float(inicio_total)
        salida = []
        for tok, peso in zip(tokens, pesos):
            dur = rango * (peso / suma_pesos)
            salida.append(
                {
                    "texto": tok,
                    "inicio_ms": int(round(cursor)),
                    "fin_ms": int(round(cursor + dur)),
                }
            )
            cursor += dur
        return salida

    # Alineación por anclas con expansión fonética
    exp_words, exp_owner = _expandir_subtitulo_con_diccionario(tokens, dicc)
    tts_norm = [_normalizar_token(str(p.get("texto", ""))) for p in palabras_tts]

    matcher = difflib.SequenceMatcher(None, exp_words, tts_norm, autojunk=False)
    exp_tiempos: list[tuple[int, int] | None] = [None] * len(exp_words)

    def _distribuir_rango(a1: int, a2: int, t_ini: int, t_fin: int) -> None:
        if a2 <= a1:
            return
        t_fin = max(t_fin, t_ini + 40 * (a2 - a1))
        pesos = [max(len(exp_words[k]), 2) for k in range(a1, a2)]
        suma = sum(pesos) or 1
        cur = float(t_ini)
        for k, peso in zip(range(a1, a2), pesos):
            dur = (t_fin - t_ini) * (peso / suma)
            exp_tiempos[k] = (int(round(cur)), int(round(cur + dur)))
            cur += dur

    opcodes = matcher.get_opcodes()
    for tag, a1, a2, b1, b2 in opcodes:
        if tag == "equal":
            for offset in range(a2 - a1):
                p = palabras_tts[b1 + offset]
                exp_tiempos[a1 + offset] = (int(p["inicio_ms"]), int(p["fin_ms"]))
        elif tag == "replace":
            t_ini = int(palabras_tts[b1]["inicio_ms"])
            t_fin = int(palabras_tts[b2 - 1]["fin_ms"])
            _distribuir_rango(a1, a2, t_ini, t_fin)

    # Rellenar cualquier tramo 'delete' interpolando entre las anclas vecinas más cercanas
    n_exp = len(exp_words)
    t_global_ini = int(palabras_tts[0]["inicio_ms"])
    t_global_fin = max(int(palabras_tts[-1]["fin_ms"]), t_global_ini + 400)
    idx = 0
    while idx < n_exp:
        if exp_tiempos[idx] is not None:
            idx += 1
            continue
        fin_gap = idx
        while fin_gap < n_exp and exp_tiempos[fin_gap] is None:
            fin_gap += 1
        prev_t = exp_tiempos[idx - 1][1] if idx > 0 and exp_tiempos[idx - 1] else t_global_ini
        next_t = exp_tiempos[fin_gap][0] if fin_gap < n_exp and exp_tiempos[fin_gap] else t_global_fin
        if next_t <= prev_t:
            next_t = prev_t + 120 * (fin_gap - idx)
        _distribuir_rango(idx, fin_gap, prev_t, next_t)
        idx = fin_gap

    # Consolidar de palabras expandidas a tokens originales de texto_subtitulo
    inicios: list[int | None] = [None] * len(tokens)
    fines: list[int | None] = [None] * len(tokens)
    for k, owner in enumerate(exp_owner):
        par = exp_tiempos[k]
        if par is None:
            continue
        ti, tf = par
        if inicios[owner] is None or ti < inicios[owner]:
            inicios[owner] = ti
        if fines[owner] is None or tf > fines[owner]:
            fines[owner] = tf

    salida: list[dict] = []
    ultimo_fin = 0
    max_ms = max(duracion_ms, t_global_fin)
    for i, tok in enumerate(tokens):
        ti = inicios[i] if inicios[i] is not None else ultimo_fin
        tf = fines[i] if fines[i] is not None else (ti + 120)
        ti = max(0, min(ti, max_ms))
        if i > 0 and ti < salida[-1]["inicio_ms"]:
            ti = salida[-1]["inicio_ms"]
        tf = max(ti + 40, min(tf, max_ms + 200))
        salida.append({"texto": tok, "inicio_ms": int(ti), "fin_ms": int(tf)})
        ultimo_fin = int(tf)

    return salida


async def sintetizar_edge_tts(
    texto: str, voz: str, salida_mp3: Path, velocidad: str
) -> list[dict]:
    import edge_tts

    palabras: list[dict] = []
    try:
        comunicador = edge_tts.Communicate(
            texto, voice=voz, rate=velocidad, boundary="WordBoundary"
        )
    except TypeError:
        comunicador = edge_tts.Communicate(texto, voice=voz, rate=velocidad)

    with salida_mp3.open("wb") as archivo:
        async for chunk in comunicador.stream():
            tipo = chunk.get("type")
            if tipo == "audio":
                archivo.write(chunk["data"])
            elif tipo == "WordBoundary":
                # edge-tts entrega offset y duration en ticks de 100 ns -> dividir entre 10_000 para ms
                inicio_ms = int(chunk.get("offset", 0) // 10_000)
                dur_ms = max(int(chunk.get("duration", 0) // 10_000), 60)
                palabras.append(
                    {
                        "texto": str(chunk.get("text", "")),
                        "inicio_ms": inicio_ms,
                        "fin_ms": inicio_ms + dur_ms,
                    }
                )
    return palabras


def sintetizar_kokoro(
    texto: str, voz: str, salida_wav: Path, modelo: Path, voces_bin: Path
) -> None:
    import soundfile as sf
    from kokoro_onnx import Kokoro

    kokoro = Kokoro(str(modelo), str(voces_bin))
    muestras, frecuencia = kokoro.create(texto, voice=voz, speed=1.0, lang="es")
    sf.write(str(salida_wav), muestras, frecuencia)


def buscar_audio_manual(escena_id: str) -> Path | None:
    for ext in (".mp3", ".wav", ".m4a", ".ogg"):
        c = AUDIOS_DIR / f"{escena_id}{ext}"
        if c.exists():
            return c
    return None


def main() -> int:
    parser = argparse.ArgumentParser(description="Genera voces y subtítulos sincronizados.")
    parser.add_argument("--motor", choices=("edge-tts", "kokoro", "manual"), default="edge-tts")
    parser.add_argument("--voz", default="es-MX-JorgeNeural")
    parser.add_argument("--velocidad", default="+6%")
    parser.add_argument("--kokoro-modelo", default="/tmp/kokoro/kokoro-v1.0.onnx")
    parser.add_argument("--kokoro-voces", default="/tmp/kokoro/voices-v1.0.bin")
    args = parser.parse_args()

    AUDIOS_DIR.mkdir(parents=True, exist_ok=True)
    guion = cargar_json(GUION_PATH)
    diccionario = cargar_diccionario(DICC_PATH)
    print(f"Diccionario fonético cargado: {len(diccionario)} reglas.")
    subtitulos_por_escena: dict[str, list[dict]] = {}

    for escena in guion["escenas"]:
        escena_id = escena["id"]
        texto_sub = escena.get("texto_subtitulo", "")
        texto_base = escena.get("texto_voz") or texto_sub
        texto_final = aplicar_diccionario(texto_base, diccionario) if texto_base.strip() else ""

        if not texto_final.strip():
            escena.pop("audio", None)
            subtitulos_por_escena[escena_id] = []
            print(f"[VISUAL] {escena_id} ({escena['duracion_segundos']}s)")
            continue

        palabras_tts: list[dict] = []
        if args.motor == "manual":
            encontrado = buscar_audio_manual(escena_id)
            if not encontrado:
                escena.pop("audio", None)
                subtitulos_por_escena[escena_id] = alinear_subtitulo_con_tiempos(
                    texto_sub, [], int(escena["duracion_segundos"] * 1000), diccionario
                )
                print(f"[AVISO] Sin audio manual para '{escena_id}'")
                continue
            audio_salida = encontrado
        elif args.motor == "edge-tts":
            audio_salida = AUDIOS_DIR / f"{escena_id}.mp3"
            print(f"[Edge-TTS] {escena_id}: {texto_final}")
            palabras_tts = asyncio.run(
                sintetizar_edge_tts(texto_final, args.voz, audio_salida, args.velocidad)
            )
        else:
            audio_salida = AUDIOS_DIR / f"{escena_id}.wav"
            print(f"[Kokoro] {escena_id}: {texto_final}")
            sintetizar_kokoro(
                texto_final,
                args.voz,
                audio_salida,
                Path(args.kokoro_modelo),
                Path(args.kokoro_voces),
            )

        dur_s = obtener_duracion_segundos(audio_salida)
        escena["audio"] = f"audios/{audio_salida.name}"
        escena["duracion_segundos"] = dur_s
        subtitulos_por_escena[escena_id] = alinear_subtitulo_con_tiempos(
            texto_sub, palabras_tts, int(dur_s * 1000), diccionario
        )
        print(
            f"  -> {escena['audio']} ({dur_s}s, {len(palabras_tts)} marcas TTS)"
        )

    guardar_json(GUION_PATH, guion)
    guardar_json(SUBS_PATH, subtitulos_por_escena)
    print("Guion y subtitulos_tiempos.json actualizados.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
