"""Two-pass loudness master for a rendered video (video stream copied untouched).

Usage: python -I master.py <in.mp4> <out.mp4> [--lufs -14] [--tp -1]
"""
import argparse
import json
import re
import subprocess

ap = argparse.ArgumentParser()
ap.add_argument('src')
ap.add_argument('out')
ap.add_argument('--lufs', type=float, default=-14)
ap.add_argument('--tp', type=float, default=-1)
a = ap.parse_args()

base = f'loudnorm=I={a.lufs}:TP={a.tp}:LRA=11'
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.src, '-af', base + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.findall(r'\{[^{}]*\}', log)[-1])
print(f"pass 1: I={m['input_i']} LUFS, TP={m['input_tp']} dBTP, LRA={m['input_lra']}")
af = (f"{base}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.src, '-af', af, '-ar', '48000', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', a.out], check=True)
chk = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.out, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
summary = chk[chk.rfind('Summary:'):]
i = re.search(r'I:\s+(-?[\d.]+) LUFS', summary).group(1)
p = re.search(r'Peak:\s+(-?[\d.]+) dBFS', summary).group(1)
print(f'master: I={i} LUFS, true peak={p} dBFS -> {a.out}')
