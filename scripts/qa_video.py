#!/usr/bin/env python3
"""Post-render technical QA for exported MP4. Creative QA still requires visual inspection."""
import argparse, json, subprocess, sys
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument('video')
p.add_argument('--min-seconds', type=float, default=5)
p.add_argument('--max-seconds', type=float, default=180)
a=p.parse_args()
video=Path(a.video)
if not video.is_file(): sys.exit('FAIL: video file missing')
r=subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(video)],capture_output=True,text=True)
if r.returncode: sys.exit('FAIL: ffprobe failed: '+r.stderr)
j=json.loads(r.stdout)
videos=[s for s in j['streams'] if s['codec_type']=='video']
audios=[s for s in j['streams'] if s['codec_type']=='audio']
issues=[]
if not videos: issues.append('missing video stream')
if not audios: issues.append('missing audio stream')
if videos:
    v=videos[0]
    if (v.get('width'),v.get('height')) != (1080,1920): issues.append('not 1080x1920')
    if v.get('codec_name')!='h264': issues.append('not H.264')
duration=float(j['format'].get('duration',0))
if not a.min_seconds<=duration<=a.max_seconds: issues.append(f'duration out of range: {duration:.1f}s')
if video.stat().st_size<100_000: issues.append('suspiciously small file')
print(json.dumps({'video':str(video),'duration_seconds':round(duration,2),'resolution':f"{videos[0].get('width')}x{videos[0].get('height')}" if videos else None,'audio':bool(audios),'issues':issues},indent=2))
if issues: sys.exit(1)
print('PASS: technical metadata checks (visual/audio playback checks still required)')
