#!/usr/bin/env python3
"""
Genera efectos de sonido (SFX), sonidos estilo meme y una cama musical ambiente sutil
en WAV usando únicamente la biblioteca estándar de Python (100% libre de derechos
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


def guardar_wav(ruta: Path, muestras: list[float], respetar_existente: bool = False) -> None:
    ruta.parent.mkdir(parents=True, exist_ok=True)
    if respetar_existente and ruta.exists() and ruta.stat().st_size > 1000:
        print(f"  [conservado real] {ruta.name} ({ruta.stat().st_size} bytes)")
        return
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
    """Impacto grave estilo documental para aperturas y cierres."""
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


def generar_vine_boom() -> list[float]:
    """Golpe sub-bass exagerado estilo meme de YouTube para revelaciones."""
    dur = 1.25
    n = int(SR * dur)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 148.0 * math.exp(-t * 5.0) + 38.0
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 3.1) * min(1.0, t / 0.008)
        crudo = math.sin(phase) * 0.92 + math.sin(phase * 2.0) * 0.25 + math.sin(phase * 3.0) * 0.12
        # Saturación suave para el típico punch de meme
        val = math.tanh(crudo * 1.9) * env * 0.78
        out.append(val)
    return out


def generar_bruh_horn() -> list[float]:
    """Cornetazo cómico descendente estilo meme ("¿en serio?")."""
    dur = 0.85
    n = int(SR * dur)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 185.0 * (1.0 - 0.36 * min(1.0, t / 0.75)) + 6.0 * math.sin(2 * math.pi * 24 * t)
        phase += 2.0 * math.pi * freq / SR
        env = min(1.0, t / 0.02) * math.exp(-t * 2.2)
        # Timbre metálico tipo trompeta de juguete
        val = (
            math.sin(phase) * 0.55
            + math.sin(phase * 2.0) * 0.28
            + math.sin(phase * 3.0) * 0.16
            + math.sin(phase * 4.0) * 0.08
        )
        out.append(math.tanh(val * 1.6) * env * 0.52)
    return out


def generar_sad_trombone() -> list[float]:
    """Trombón triste clásico de 4 notas (wah-wah-wah-waaaah)."""
    notas = [
        (293.66, 0.32),  # D4
        (277.18, 0.32),  # C#4
        (261.63, 0.32),  # C4
        (246.94, 0.92),  # B3 con caída
    ]
    out: list[float] = []
    for idx, (f_base, dur) in enumerate(notas):
        n = int(SR * dur)
        phase = 0.0
        for i in range(n):
            t = i / SR
            p = i / max(n - 1, 1)
            vib = math.sin(2 * math.pi * 5.2 * t) * (5.5 if idx == 3 else 2.2)
            caida = -28.0 * (p ** 1.7) if idx == 3 else -3.5 * p
            freq = max(90.0, f_base + caida + vib)
            phase += 2.0 * math.pi * freq / SR
            env = min(1.0, t / 0.03) * (1.0 - 0.72 * p if idx < 3 else (1.0 - p ** 1.6))
            raw = (
                math.sin(phase) * 0.55
                + math.sin(phase * 2.0) * 0.25
                + math.sin(phase * 3.0) * 0.12
            )
            out.append(math.tanh(raw * 1.4) * env * 0.45)
        # Micro silencio entre notas
        if idx < 3:
            out.extend([0.0] * int(SR * 0.04))
    return out


def generar_pop_3d() -> list[float]:
    """Pop suave y brillante para la entrada de íconos 3D."""
    dur = 0.22
    n = int(SR * dur)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 280.0 + 440.0 * math.exp(-t * 18.0)
        phase += 2.0 * math.pi * freq / SR
        env = min(1.0, t / 0.008) * math.exp(-t * 16.0)
        out.append(math.sin(phase) * env * 0.55)
    return out


def generar_tick_24h() -> list[float]:
    """Secuencia rápida de tic-tac de reloj para la espera de 24 horas."""
    dur = 2.4
    n = int(SR * dur)
    out = [0.0] * n
    golpes = 8
    paso = n // golpes
    for g in range(golpes):
        inicio = g * paso
        base_f = 1320.0 if g % 2 == 0 else 960.0
        for i in range(int(SR * 0.045)):
            if inicio + i >= n:
                break
            t = i / SR
            env = math.exp(-t * 75.0)
            out[inicio + i] += math.sin(2 * math.pi * base_f * t) * env * 0.40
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
            freq = 920.0 * math.exp(-t * 8.5) + 90.0
            phase += 2.0 * math.pi * freq / SR
            ruido = rng.uniform(-1.0, 1.0) * 0.25
            env = math.exp(-t * 2.8)
            out.append((math.sin(phase) * 0.65 + math.sin(phase * 2.7) * 0.2 + ruido) * env * 0.72)
        else:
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
        prev1 = prev1 + 0.35 * (ruido - prev1)
        prev2 = prev2 + 0.10 * (prev1 - prev2)
        out.append((prev1 - prev2) * env * 0.35)
    return out


def generar_ambiente(dur: float = 24.0) -> list[float]:
    """Pad ambiente oscuro y sutil que evita silencios incómodos entre frases."""
    n = int(SR * dur)
    out = []
    freqs = [73.42, 110.00, 174.61, 220.00]
    for i in range(n):
        t = i / SR
        lfo = 0.65 + 0.35 * math.sin(2.0 * math.pi * t / dur)
        s = (
            math.sin(2.0 * math.pi * freqs[0] * t) * 0.36
            + math.sin(2.0 * math.pi * freqs[1] * t) * 0.24
            + math.sin(2.0 * math.pi * freqs[2] * t) * 0.14 * lfo
            + math.sin(2.0 * math.pi * freqs[3] * t) * 0.08 * (1.0 - 0.3 * lfo)
        )
        fade = min(1.0, t / 1.5, (dur - t) / 1.5)
        out.append(s * fade * 0.20)
    return out


def main() -> None:
    guardar_wav(SFX_DIR / "sfx_boom.wav", generar_boom())
    guardar_wav(SFX_DIR / "sfx_vine_boom.wav", generar_vine_boom(), respetar_existente=True)
    guardar_wav(SFX_DIR / "sfx_bruh_horn.wav", generar_bruh_horn(), respetar_existente=True)
    guardar_wav(SFX_DIR / "sfx_sad_trombone.wav", generar_sad_trombone(), respetar_existente=True)
    guardar_wav(SFX_DIR / "sfx_pop_3d.wav", generar_pop_3d())
    guardar_wav(SFX_DIR / "sfx_tick_24h.wav", generar_tick_24h())
    guardar_wav(SFX_DIR / "sfx_whoosh.wav", generar_whoosh())
    guardar_wav(SFX_DIR / "sfx_scratch.wav", generar_scratch(), respetar_existente=True)
    guardar_wav(SFX_DIR / "sfx_marker.wav", generar_marker())
    guardar_wav(SFX_DIR / "musica_ambiente.wav", generar_ambiente())
    print(f"SFX documentales + meme generados en {SFX_DIR}")


if __name__ == "__main__":
    main()
