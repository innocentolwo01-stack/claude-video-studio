"""Print the integrated loudness of an audio file (for BRAND.musicFileLufs or a voice check).

Usage: python -I scripts/lufs.py <file>
"""
import re
import subprocess
import sys

log = subprocess.run(['ffmpeg', '-hide_banner', '-i', sys.argv[1], '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
print(re.findall(r'I:\s+(-?[\d.]+) LUFS', log[log.rfind('Summary:'):])[0], 'LUFS')
