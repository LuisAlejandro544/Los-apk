#!/usr/bin/env python3
"""
Generador modular de narración para el documental.

Funciones principales:
1. Lee video/data/guion_escenas.json y video/data/diccionario_fonetico.json.
2. Aplica reemplazos fonéticos (útil para siglas/anglicismos estilo Loquendo).
3. Soporta tres modos de voz:
   - edge-tts : voces neuronales gratuitas en español (ej. es-MX-JorgeNeural).
   - kokoro   : modelo ligero Kokoro-82M (Apache 2.0, sin copyleft ni créditos).
   - manual   : usa audios ya subidos en video/public/audios/<id>.mp3 o .wav (ej. Loquendo).
4. Mide la duración real con ffprobe y actualiza guion_escenas.json antes de renderizar.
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
AUDIOS_DIR = BASE_DIR / "public" / "audios"


def cargar_json(ruta: Path) -> dict:
    with ruta.open("r", encoding="utf-8") as archivo:
        return json.load(archivo)


def guardar_json(ruta: Path, datos: dict) -> None:
    with ruta.open("w", encoding="utf-8") as archivo:
        json.dump(datos, archivo, ensure_ascii=False, indent=2)
        archivo.write("\n")


def aplicar_diccionario(texto: str, reemplazos: dict[str, str]) -> str:
    """Reemplaza términos largos primero para evitar sustituciones parciales."""
    resultado = texto
    for clave in sorted(reemplazos.keys(), key=len, reverse=True):
        valor = reemplazos[clave]
        patron = re.compile(rf"\b{re.escape(clave)}\b")
        resultado = patron.sub(valor, resultado)
    return resultado


def obtener_duracion_segundos(ruta_audio: Path) -> float:
    """Consulta la duración exacta del archivo de audio usando ffprobe."""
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


async def sintetizar_edge_tts(texto: str, voz: str, salida_mp3: Path, velocidad: str) -> None:
    import edge_tts

    comunicador = edge_tts.Communicate(texto, voice=voz, rate=velocidad)
    await comunicador.save(str(salida_mp3))


def sintetizar_kokoro(
    texto: str,
    voz: str,
    salida_wav: Path,
    modelo: Path,
    voces_bin: Path,
) -> None:
    import soundfile as sf
    from kokoro_onnx import Kokoro

    kokoro = Kokoro(str(modelo), str(voces_bin))
    muestras, frecuencia = kokoro.create(texto, voice=voz, speed=1.0, lang="es")
    sf.write(str(salida_wav), muestras, frecuencia)


def buscar_audio_manual(escena_id: str) -> Path | None:
    for extension in (".mp3", ".wav", ".m4a", ".ogg"):
        candidato = AUDIOS_DIR / f"{escena_id}{extension}"
        if candidato.exists():
            return candidato
    return None


def main() -> int:
    parser = argparse.ArgumentParser(description="Genera voces y sincroniza duraciones.")
    parser.add_argument(
        "--motor",
        choices=("edge-tts", "kokoro", "manual"),
        default="edge-tts",
        help="Motor de síntesis o uso de audios manuales (Loquendo).",
    )
    parser.add_argument(
        "--voz",
        default="es-MX-JorgeNeural",
        help="Identificador de voz (Edge-TTS: es-MX-JorgeNeural; Kokoro: em_alex/ef_dora).",
    )
    parser.add_argument(
        "--velocidad",
        default="+0%",
        help="Ajuste de velocidad para Edge-TTS (ej. +5%% o -5%%).",
    )
    parser.add_argument("--kokoro-modelo", default="/tmp/kokoro/kokoro-v1.0.onnx")
    parser.add_argument("--kokoro-voces", default="/tmp/kokoro/voices-v1.0.bin")
    args = parser.parse_args()

    AUDIOS_DIR.mkdir(parents=True, exist_ok=True)
    guion = cargar_json(GUION_PATH)
    diccionario = cargar_json(DICC_PATH).get("reemplazos", {})

    for escena in guion["escenas"]:
        escena_id = escena["id"]
        texto_base = escena.get("texto_voz") or escena["texto_subtitulo"]
        texto_final = aplicar_diccionario(texto_base, diccionario)

        if args.motor == "manual":
            encontrado = buscar_audio_manual(escena_id)
            if not encontrado:
                print(f"[AVISO] Sin audio manual para '{escena_id}', se conserva duración.")
                escena.pop("audio", None)
                continue
            audio_salida = encontrado
        elif args.motor == "edge-tts":
            audio_salida = AUDIOS_DIR / f"{escena_id}.mp3"
            print(f"[Edge-TTS] {escena_id}: {texto_final}")
            asyncio.run(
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

        escena["audio"] = f"audios/{audio_salida.name}"
        escena["duracion_segundos"] = obtener_duracion_segundos(audio_salida)
        print(f"  -> {escena['audio']} ({escena['duracion_segundos']}s)")

    guardar_json(GUION_PATH, guion)
    print("Guion actualizado con duraciones reales de audio.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
