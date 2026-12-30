#!/usr/bin/env python3
"""
Genera efectos de sonido (SFX) y una cama musical ambiente sutil en WAV
usando únicamente la biblioteca estándar de Python (100% libre de derechos
y sin dependencias pesadas).
"""

from __future__ import annotations

import math
import random
import struct
import wave
from pathlib import Path

SFX_DIR = Path(__file__).resolve().parent.parent / "public" / "sfx"
SR = 44100


def guardar_wav(ruta: Path, muestras: list[float]) -> None:
    ruta.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(ruta), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for m in muestras:
            v = max(-1.0, min(1.0, m))
            frames += struct.pack("<h", int(v * 32767))
        wf.writeframes(frames)


def generar_boom() -> list[float]:
    """Impacto grave estilo documental para el gancho inicial."""
    dur = 1.6
    n = int(SR * dur)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 115.0 * math.exp(-t * 3.4) + 34.0
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 2.5) * min(1.0, t / 0.015)
        val = math.sin(phase) * 0.78 + math.sin(phase * 2.0) * 0.14
        out.append(val * env * 0.65)
    return out


def generar_whoosh() -> list[float]:
    """Transición rápida de aire suavizado entre escenas."""
    dur = 0.42
    n = int(SR * dur)
    rng = random.Random(42)
    out = []
    prev = 0.0
    for i in range(n):
        t = i / dur / SR
        env = math.sin(math.pi * t) ** 1.7
        alpha = 0.06 + 0.25 * env
        ruido = rng.uniform(-1.0, 1.0)
        prev = prev + alpha * (ruido - prev)
        out.append(prev * env * 0.48)
    return out


def generar_scratch() -> list[float]:
    """Efecto de freno de disco / pausa dramática para el remate cómico."""
    dur = 0.62
    n = int(SR * dur)
    rng = random.Random(99)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        if t < 0.28:
            # Barrido agudo-grave imitando scratch de vinilo
            freq = 920.0 * math.exp(-t * 8.5) + 90.0
            phase += 2.0 * math.pi * freq / SR
            ruido = rng.uniform(-1.0, 1.0) * 0.25
            env = math.exp(-t * 2.8)
            out.append((math.sin(phase) * 0.65 + math.sin(phase * 2.7) * 0.2 + ruido) * env * 0.72)
        else:
            # Golpe seco de pausa ("thud")
            dt = t - 0.28
            freq = 150.0 * math.exp(-dt * 12.0) + 45.0
            phase += 2.0 * math.pi * freq / SR
            env = math.exp(-dt * 10.0)
            out.append(math.sin(phase) * env * 0.55)
    return out


def generar_marker() -> list[float]:
    """Sutil sonido de resaltador deslizando sobre papel."""
    dur = 0.34
    n = int(SR * dur)
    rng = random.Random(7)
    out = []
    prev1 = 0.0
    prev2 = 0.0
    for i in range(n):
        p = i / max(n - 1, 1)
        env = math.sin(math.pi * p) ** 1.1
        ruido = rng.uniform(-1.0, 1.0)
        # Pasa-banda simple para textura de marcador
        prev1 = prev1 + 0.35 * (ruido - prev1)
        prev2 = prev2 + 0.10 * (prev1 - prev2)
        out.append((prev1 - prev2) * env * 0.35)
    return out


def generar_ambiente(dur: float = 24.0) -> list[float]:
    """Pad ambiente oscuro y sutil que evita silencios incómodos entre frases."""
    n = int(SR * dur)
    out = []
    # Acorde menor muy suave (Re menor: D2, A2, F3)
    freqs = [73.42, 110.00, 174.61, 220.00]
    for i in range(n):
        t = i / SR
        # Fundido cruzado natural para loop continuo
        lfo = 0.65 + 0.35 * math.sin(2.0 * math.pi * t / dur)
        s = (
            math.sin(2.0 * math.pi * freqs[0] * t) * 0.36
            + math.sin(2.0 * math.pi * freqs[1] * t) * 0.24
            + math.sin(2.0 * math.pi * freqs[2] * t) * 0.14 * lfo
            + math.sin(2.0 * math.pi * freqs[3] * t) * 0.08 * (1.0 - 0.3 * lfo)
        )
        # Fade-in/out de 1.5s en extremos para loop limpio
        fade = min(1.0, t / 1.5, (dur - t) / 1.5)
        out.append(s * fade * 0.20)
    return out


def main() -> None:
    guardar_wav(SFX_DIR / "sfx_boom.wav", generar_boom())
    guardar_wav(SFX_DIR / "sfx_whoosh.wav", generar_whoosh())
    guardar_wav(SFX_DIR / "sfx_scratch.wav", generar_scratch())
    guardar_wav(SFX_DIR / "sfx_marker.wav", generar_marker())
    guardar_wav(SFX_DIR / "musica_ambiente.wav", generar_ambiente())
    print(f"SFX y cama ambiente generados en {SFX_DIR}")


if __name__ == "__main__":
    main()
