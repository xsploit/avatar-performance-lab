"""Read the Pip exercise's INP and animate a take. Only handles its flat, affine quads."""

import argparse, io, json, math, subprocess, shutil, wave
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
from pip_rig import SIZE

from rig_probe import inspect_inp
from sweep import sample

RATE = 48000
FPS = 60
N = 300


def take():
    # The same event starts a note in sample time and a mouth gesture in frame time.
    sound = np.zeros(N * RATE // FPS)
    time = np.arange(N) / FPS
    speech = np.zeros(N)
    for start, duration, hz in [
        (0.34, 0.16, 659.25),
        (0.56, 0.24, 880),
        (0.84, 0.25, 988),
        (2.08, 0.22, 493.88),
        (2.38, 0.38, 740),
        (3.68, 0.14, 988),
        (3.88, 0.15, 880),
        (4.08, 0.39, 1318.51),
    ]:
        i = round(start * RATE)
        t = np.arange(round(duration * RATE)) / RATE
        env = np.sin(math.pi * t / duration) ** 1.3
        phase = 2 * math.pi * hz * t + 0.33 * np.sin(24 * t)
        sound[i : i + len(t)] += 0.15 * env * (np.sin(phase) + 0.15 * np.sin(phase * 2))
        u = np.clip((time - start + 0.024) / duration, 0, 1)
        speech = np.maximum(speech, np.sin(np.pi * u) ** 1.3)

    def smooth(t):
        u = np.clip(t, 0, 1)
        return u * u * (3 - 2 * u)

    def lid(t):
        return 1 - smooth((time - t) / 0.075) + smooth((time - t - 0.112) / 0.122)

    yaw = (
        28 * smooth((time - 0.28) / 0.74)
        - 57 * smooth((time - 1.47) / 0.67)
        + 29 * smooth((time - 3.19) / 0.65)
    )
    pitch = 7 * np.sin(time * math.pi * 1.6) * np.sin(math.pi * time / 5)
    a = lid(1.59) * lid(3.56)
    b = lid(1.59)
    x = vel = 0.0
    track = []
    for j in range(N):
        target = -0.007 * (yaw[j] - yaw[max(0, j - 1)]) * FPS
        for _ in range(3):
            dt = 1 / (FPS * 3)
            vel += (14**2 * (target - x) - 2 * 0.48 * 14 * vel) * dt
            x += vel * dt
        track.append(
            {
                "Angle": [yaw[j], pitch[j]],
                "Eye A": a[j],
                "Eye B": b[j],
                "Speech": speech[j],
                "Beacon": 1.0,
                "Sway": float(np.clip(x, -1, 1)),
            }
        )
    return track, sound


def load(path):
    data = path.read_bytes()
    report = inspect_inp(data, False)
    if report["issues"]:
        raise ValueError(report["issues"])
    end = 12 + int.from_bytes(data[8:12], "big")
    m = json.loads(data[12:end])
    if m["meta"]["name"] != "Pip":
        raise ValueError("The preview supports only Pip fixtures")
    parts = m["nodes"]["children"]
    i = end + 12
    cached = {}
    for index, n in enumerate(parts):
        if n["textures"][0] != index or n["mesh"]["indices"] != [0, 1, 2, 1, 3, 2]:
            raise ValueError("Only direct Pip quads in plate order are supported")
        length = int.from_bytes(data[i : i + 4], "big")
        with Image.open(io.BytesIO(data[i + 5 : i + 5 + length])) as im:
            if im.mode != "RGBA" or max(im.size) > SIZE + 4:
                raise ValueError("Bad Pip texture")
            tex = np.asarray(im).astype(np.float32) / 255
        i += 5 + length
        v = np.asarray(n["mesh"]["verts"]).reshape(4, 2)
        cached[n["uuid"]] = (v, tex, [])
    for p in m["param"]:
        for b in p["bindings"]:
            cached[b["node"]][-1].append((p, b, np.array(b["values"])))
    return m, cached


def render(model, pose):
    m, parts = model
    if set(pose) != {p["name"] for p in m["param"]}:
        raise ValueError("Unexpected or missing channel")
    frame = np.empty((SIZE, SIZE, 3), dtype=np.float32)
    frame[:] = [31 / 255, 29 / 255, 54 / 255]
    for verts, tex, bindings in parts.values():
        xy = verts + SIZE / 2
        alpha = 1.0
        for p, b, grid in bindings:
            raw = pose[p["name"]]
            value = raw if p["is_vec2"] else [raw, 0]
            if (
                not isinstance(value, (list, tuple))
                or len(value) != 2
                or any(
                    type(t) not in (int, float, np.float64) or not math.isfinite(t)
                    for t in value
                )
            ):
                raise ValueError(f"Check pose channel {p['name']}")
            v = sample(p, b, value, grid)
            if b["param_name"] == "deform":
                xy += v
            elif b["param_name"] == "opacity":
                alpha *= float(v)
            else:
                raise ValueError("Unsupported property")
        if alpha <= 0:
            continue
        if not np.allclose(xy[3], xy[1] + xy[2] - xy[0]):
            raise ValueError("Non-affine quad")
        x, y = np.maximum(np.floor(xy.min(0)) - 1, 0).astype(int)
        r, d = np.minimum(np.ceil(xy.max(0)) + 1, SIZE).astype(int)
        if x >= r or y >= d:
            continue
        h, w = tex.shape[:2]
        src = np.float32([[0, 0], [w, 0], [0, h]]) - 0.5
        mat = cv2.getAffineTransform(src, np.float32(xy[:3] - [x + 0.5, y + 0.5]))
        part = cv2.warpAffine(tex, mat, (int(r - x), int(d - y))) * alpha
        frame[y:d, x:r] = part[:, :, :3] + frame[y:d, x:r] * (1 - part[:, :, 3:])
    return np.uint8(np.clip(np.rint(frame * 255), 0, 255))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument(
        "--track",
        type=Path,
        help="Visual overrides for 300 frames. Notes audio stays fixed.",
    )
    opt = parser.parse_args()
    if not shutil.which("ffmpeg"):
        parser.error("Install FFmpeg with libx264 and add it to PATH")
    d = opt.folder
    model = load(d / "Pip.inp")
    track, sound = take()
    if opt.track:
        track = json.loads(opt.track.read_text(encoding="utf8"))
        if not isinstance(track, list) or len(track) != N:
            raise ValueError("Expected 300 poses")
    else:
        (d / "take.json").write_text(json.dumps(track, indent=1), encoding="utf8")
    with wave.open(str(d / "notes.wav"), "wb") as wav:
        wav.setparams((1, 2, RATE, 0, "NONE", ""))
        wav.writeframes(np.int16(sound * 32767).astype("<i2").tobytes())
    cmd = [
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-f",
        "rawvideo",
        "-pixel_format",
        "rgb24",
        "-video_size",
        "512x512",
        "-framerate",
        str(FPS),
        "-i",
        "pipe:0",
        "-i",
        str(d / "notes.wav"),
        "-c:v",
        "libx264",
        "-crf",
        "16",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-movflags",
        "+faststart",
        str(d / "Pip.mp4"),
    ]
    try:
        with subprocess.Popen(cmd, stdin=subprocess.PIPE) as enc:
            for pose in track:
                enc.stdin.write(render(model, pose).tobytes())
            enc.stdin.close()
            if enc.wait():
                parser.error("FFmpeg encoding failed. Check codec and output path.")
    except OSError as error:
        parser.error(f"FFmpeg pipe failed. Check codec and output path. {error}")
    print(d / "Pip.mp4", len(track), "frames")


if __name__ == "__main__":
    main()
