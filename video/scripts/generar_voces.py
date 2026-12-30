#!/usr/bin/env python3
"""
Generador modular v2 de narración y subtítulos sincronizados palabra por palabra.

- Soporta Edge-TTS (con eventos reales WordBoundary para subtítulos tipo YouTube pro),
  Kokoro-82M (Apache 2.0) y audios manuales (Loquendo clásico).
- Mide la duración real con ffprobe y actualiza video/data/guion_escenas.json.
- Guarda tiempos exactos por palabra en video/data/subtitulos_tiempos.json.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import re
import subprocess
import sys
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


def aplicar_diccionario(texto: str, reemplazos: dict[str, str]) -> str:
    resultado = texto
    for clave in sorted(reemplazos.keys(), key=len, reverse=True):
        valor = reemplazos[clave]
        patron = re.compile(rf"\b{re.escape(clave)}\b")
        resultado = patron.sub(valor, resultado)
    return resultado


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
) -> list[dict]:
    """
    Mapea las palabras limpias de texto_subtitulo (con ortografía correcta)
    a los tiempos reales de WordBoundary del narrador.
    """
    tokens = texto_subtitulo.split()
    if not tokens:
        return []

    if palabras_tts and len(tokens) == len(palabras_tts):
        return [
            {
                "texto": tok,
                "inicio_ms": int(p["inicio_ms"]),
                "fin_ms": int(p["fin_ms"]),
            }
            for tok, p in zip(tokens, palabras_tts)
        ]

    # Alineación proporcional dentro del rango real de habla (inicio -> fin del TTS)
    if palabras_tts:
        inicio_total = int(palabras_tts[0]["inicio_ms"])
        fin_total = max(int(palabras_tts[-1]["fin_ms"]), inicio_total + 400)
    else:
        inicio_total = 0
        fin_total = max(duracion_ms, 500)

    rango = max(fin_total - inicio_total, 400)
    pesos = [max(len(t), 2) + (3 if t.endswith((".", ",", ";", ":", "!", "?")) else 0) for t in tokens]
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
    diccionario = cargar_json(DICC_PATH).get("reemplazos", {})
    subtitulos_por_escena: dict[str, list[dict]] = {}

    for escena in guion["escenas"]:
        escena_id = escena["id"]
        texto_sub = escena.get("texto_subtitulo", "")
        texto_base = escena.get("texto_voz") or texto_sub
        texto_final = aplicar_diccionario(texto_base, diccionario) if texto_base.strip() else ""

        if not texto_final.strip():
            # Escena puramente visual o silenciosa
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
                    texto_sub, [], int(escena["duracion_segundos"] * 1000)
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
            texto_sub, palabras_tts, int(dur_s * 1000)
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
