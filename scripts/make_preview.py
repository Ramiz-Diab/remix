"""Cut a 30-second preview from a song and measure its sound levels for the hex field.

Usage: python scripts/make_preview.py <document id> <song file>
Needs ffmpeg and numpy. Writes public/previews/<id>.mp3 and <id>.json.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

SECONDS = 30
RATE = 22050
FPS = 20
BANDS = 24
WINDOW = 2048
OUT = Path(__file__).resolve().parent.parent / 'public' / 'previews'


def decode(path):
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'],
        capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(float) / 32768


def loudest_start(samples):
    seconds = len(samples) // RATE
    if seconds <= SECONDS:
        return 0
    energy = (samples[:seconds * RATE].reshape(seconds, RATE) ** 2).mean(axis=1)
    return int(np.convolve(energy, np.ones(SECONDS), 'valid').argmax())


def levels(samples):
    """One string per frame, one digit (0-9) per band from bass to treble."""
    samples = np.pad(samples, (WINDOW // 2, WINDOW))
    edges = np.geomspace(45, 9000, BANDS + 1) * WINDOW / RATE
    window = np.hanning(WINDOW)
    frames = []
    for i in range(int((len(samples) - 1.5 * WINDOW) / RATE * FPS)):
        start = int(i * RATE / FPS)
        power = np.abs(np.fft.rfft(samples[start:start + WINDOW] * window)) ** 2
        frames.append([
            power[int(low):max(int(low) + 1, int(np.ceil(high)))].mean()
            for low, high in zip(edges, edges[1:])
        ])
    decibels = 10 * np.log10(np.array(frames) + 1e-9)
    # Each band is scaled to its own range, so quiet treble moves as much as loud bass.
    low, high = np.percentile(decibels, [15, 98], axis=0)
    scaled = np.clip((decibels - low) / np.maximum(high - low, 6), 0, 1)
    return [''.join(str(round(v * 9)) for v in frame) for frame in scaled]


def main():
    track_id, song = sys.argv[1], sys.argv[2]
    OUT.mkdir(parents=True, exist_ok=True)
    clip = OUT / f'{track_id}.mp3'
    start = loudest_start(decode(song))
    subprocess.run(
        ['ffmpeg', '-v', 'error', '-y', '-ss', str(start), '-t', str(SECONDS), '-i', song,
         '-map', '0:a', '-map_metadata', '-1',
         '-af', f'afade=t=in:d=0.4,afade=t=out:st={SECONDS - 1.5}:d=1.5', '-b:a', '128k', str(clip)],
        check=True)
    frames = levels(decode(clip))
    (OUT / f'{track_id}.json').write_text(json.dumps({'fps': FPS, 'frames': frames}, separators=(',', ':')))
    print(f'{track_id}: from {start}s, {len(frames)} frames')


if __name__ == '__main__':
    main()
