#!/usr/bin/env python3
"""
Mezcla el audio maestro continuo del documental con FFmpeg replicando
exactamente los tiempos, transiciones superpuestas y volúmenes de
video/src/Documental.tsx, y normaliza la sonoridad al estándar de YouTube
(-14 LUFS, true peak -1.5 dBTP) con loudnorm en dos pasadas.
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

FRAMES_TRANSICION = 12


def frames_de_escena(escena: dict, fps: int) -> int:
    pausa = escena.get("pausa_despues_segundos")
    if pausa is None:
        pausa = 0.3
    dur = float(escena["duracion_segundos"])
    return max(round((dur + float(pausa)) * fps), fps)


def calcular_linea_tiempo(guion: dict) -> tuple[int, list[dict]]:
    """Calcula el inicio exacto (en frames y ms) de cada escena igual que Documental.tsx."""
    fps = int(guion.get("fps") or 30)
    cursor = 0
    eventos: list[dict] = []
    for i, escena in enumerate(guion["escenas"]):
        trans = escena.get("transicion_entrada")
        if i > 0 and trans and trans != "corte":
            cursor -= FRAMES_TRANSICION
        dur_frames = frames_de_escena(escena, fps)
        start_frames = max(cursor, 0)
        eventos.append(
            {
                "id": escena["id"],
                "tipo": escena.get("tipo", ""),
                "start_ms": round((start_frames / fps) * 1000),
                "audio": escena.get("audio"),
                "sfx_inicio": escena.get("sfx_inicio"),
            }
        )
        cursor += dur_frames
    total_frames = max(cursor, fps)
    return total_frames, eventos


def calcular_partes(total_frames: int, num_partes: int) -> list[dict]:
    """Divide [0, total_frames - 1] en rangos inclusivos contiguos y balanceados."""
    partes = max(1, min(num_partes, total_frames))
    base = total_frames // partes
    resto = total_frames % partes
    cursor = 0
    resultado = []
    for idx in range(partes):
        tam = base + (1 if idx < resto else 0)
        inicio = cursor
        fin = cursor + tam - 1
        resultado.append({"idx": idx, "inicio": inicio, "fin": fin, "frames": tam})
        cursor = fin + 1
    return resultado


def normalizar_loudness_youtube(wav_entrada: Path, wav_salida: Path) -> None:
    """
    Aplica normalización EBU R128 en dos pasadas para YouTube:
    I=-14 LUFS, TP=-1.5 dBTP, LRA=11.
    Si el análisis falla, hace fallback a loudnorm de una sola pasada.
    """
    filtro_medicion = "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json"
    proc = subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-i",
            str(wav_entrada),
            "-af",
            filtro_medicion,
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    match = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", proc.stderr, re.DOTALL)
    if match:
        stats = json.loads(match.group(0))
        filtro_aplicar = (
            "loudnorm=I=-14:TP=-1.5:LRA=11"
            f":measured_I={stats['input_i']}"
            f":measured_TP={stats['input_tp']}"
            f":measured_LRA={stats['input_lra']}"
            f":measured_thresh={stats['input_thresh']}"
            f":offset={stats['target_offset']}"
            ":linear=true"
        )
        print(
            f"Normalizando audio (2 pasadas): entrada={stats['input_i']} LUFS "
            f"(TP={stats['input_tp']} dBTP) -> objetivo=-14 LUFS (-1.5 dBTP)"
        )
    else:
        filtro_aplicar = "loudnorm=I=-14:TP=-1.5:LRA=11"
        print("Aviso: no se pudo leer JSON de loudnorm; usando 1 pasada.")

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-i",
            str(wav_entrada),
            "-af",
            filtro_aplicar,
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(wav_salida),
        ],
        check=True,
    )


def mezclar_audio(guion_path: Path, public_dir: Path, salida_wav: Path) -> None:
    guion = json.loads(guion_path.read_text(encoding="utf-8"))
    fps = int(guion.get("fps") or 30)
    total_frames, eventos = calcular_linea_tiempo(guion)
    total_seg = total_frames / fps

    entradas: list[str] = []
    filtros: list[str] = []
    etiquetas_mix: list[str] = []
    input_idx = 0

    entradas.extend(
        [
            "-f",
            "lavfi",
            "-t",
            f"{total_seg:.4f}",
            "-i",
            "anullsrc=r=48000:cl=stereo",
        ]
    )
    etiquetas_mix.append("[0:a]")
    input_idx += 1

    musica = public_dir / "sfx" / "musica_ambiente.wav"
    if musica.exists():
        entradas.extend(["-stream_loop", "-1", "-i", str(musica)])
        filtros.append(
            f"[{input_idx}:a]aformat=sample_rates=48000:channel_layouts=stereo,"
            f"atrim=0:{total_seg:.4f},asetpts=PTS-STARTPTS,volume=0.13[bg]"
        )
        etiquetas_mix.append("[bg]")
        input_idx += 1

    for ev in eventos:
        start_ms = ev["start_ms"]
        if ev["audio"]:
            ruta_voz = public_dir / ev["audio"]
            if ruta_voz.exists():
                entradas.extend(["-i", str(ruta_voz)])
                tag = f"v{input_idx}"
                filtros.append(
                    f"[{input_idx}:a]aformat=sample_rates=48000:channel_layouts=stereo,"
                    f"volume=1.0,adelay={start_ms}|{start_ms}[{tag}]"
                )
                etiquetas_mix.append(f"[{tag}]")
                input_idx += 1
        if ev["sfx_inicio"]:
            ruta_sfx = public_dir / ev["sfx_inicio"]
            if ruta_sfx.exists():
                vol = 0.62 if ev["tipo"] in ("pausa_comica", "meme_escena") else 0.36
                entradas.extend(["-i", str(ruta_sfx)])
                tag = f"s{input_idx}"
                filtros.append(
                    f"[{input_idx}:a]aformat=sample_rates=48000:channel_layouts=stereo,"
                    f"volume={vol:.2f},adelay={start_ms}|{start_ms}[{tag}]"
                )
                etiquetas_mix.append(f"[{tag}]")
                input_idx += 1

    n_mix = len(etiquetas_mix)
    filtros.append(
        f"{''.join(etiquetas_mix)}amix=inputs={n_mix}:duration=first:normalize=0,"
        f"alimiter=limit=0.89:attack=5:release=50[out]"
    )

    salida_wav.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", suffix=".ffscript", delete=False, encoding="utf-8") as tmp:
        tmp.write(";\n".join(filtros))
        script_path = Path(tmp.name)

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp_wav:
        crudo_wav = Path(tmp_wav.name)

    try:
        cmd = [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            *entradas,
            "-filter_complex_script",
            str(script_path),
            "-map",
            "[out]",
            "-c:a",
            "pcm_s16le",
            "-ar",
            "48000",
            "-ac",
            "2",
            str(crudo_wav),
        ]
        subprocess.run(cmd, check=True)
        normalizar_loudness_youtube(crudo_wav, salida_wav)
    finally:
        script_path.unlink(missing_ok=True)
        crudo_wav.unlink(missing_ok=True)

    print(
        f"Audio maestro generado y normalizado: {salida_wav} "
        f"({total_seg:.2f}s, {total_frames} frames, {n_mix} pistas mezcladas)"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Utilidad de línea de tiempo y audio maestro.")
    parser.add_argument("--guion", default="video/data/guion_escenas.json")
    parser.add_argument("--public-dir", default="video/public")
    parser.add_argument("--salida-wav", default="")
    parser.add_argument("--num-partes", type=int, default=4)
    parser.add_argument("--solo-info", action="store_true")
    args = parser.parse_args()

    guion_path = Path(args.guion)
    guion = json.loads(guion_path.read_text(encoding="utf-8"))
    total_frames, _ = calcular_linea_tiempo(guion)
    partes = calcular_partes(total_frames, args.num_partes)

    if args.solo_info:
        print(
            json.dumps(
                {
                    "fps": int(guion.get("fps") or 30),
                    "total_frames": total_frames,
                    "duracion_seg": round(total_frames / int(guion.get("fps") or 30), 2),
                    "partes": partes,
                }
            )
        )
        return 0

    if not args.salida_wav:
        parser.error("Debes indicar --salida-wav o usar --solo-info")

    mezclar_audio(guion_path, Path(args.public_dir), Path(args.salida_wav))
    return 0


if __name__ == "__main__":
    sys.exit(main())
