#!/bin/bash
# usage: bash render_studio.sh <lang> <max_MB>   (inside this folder)
# picture -> soundtrack -> loudness -16 LUFS (two-pass) -> two-pass H.264 sized to fit under max_MB
set -e
l=$1; cap=${2:-18}
o=studio/$l
[ -n "$SKIP_PIC" ] && [ -f $o.mp4.v.mp4 ] || python3 make_studio.py studio/$l.json $o.mp4
if [ -n "$AUD_FROM" ] && [ -f studio/$AUD_FROM.m4a ]; then   # same edit in another language: same soundtrack
  cp studio/$AUD_FROM.m4a $o.m4a
else
python3 make_studio_audio.py $o.mp4.ev.json $o.wav
m=$(ffmpeg -hide_banner -i $o.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
I=$(echo "$m"|python3 -c "import json,sys;d=json.load(sys.stdin);print(d['input_i'],d['input_tp'],d['input_lra'],d['input_thresh'],d['target_offset'])")
set -- $I
ffmpeg -v error -y -i $o.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$1:measured_TP=$2:measured_LRA=$3:measured_thresh=$4:offset=$5:linear=true,aresample=48000 -c:a aac -b:a 128k $o.m4a
fi
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $o.mp4.v.mp4)
vb=$(python3 -c "print(int(($cap*0.965*8*1024*1024/$dur - 132000)/1000))")
echo "duration $dur  video ${vb}k"
ffmpeg -v error -y -i $o.mp4.v.mp4 -c:v libx264 -preset veryslow -tune film -b:v ${vb}k -maxrate $((vb*2))k -bufsize $((vb*3))k -profile:v high -level 4.0 -pix_fmt yuv420p -g 60 -x264-params aq-mode=3:aq-strength=0.9:psy-rd=1.0,0.15 -pass 1 -passlogfile /tmp/x264_$l -an -f mp4 /dev/null
ffmpeg -v error -y -i $o.mp4.v.mp4 -i $o.m4a -c:v libx264 -preset veryslow -tune film -b:v ${vb}k -maxrate $((vb*2))k -bufsize $((vb*3))k -profile:v high -level 4.0 -pix_fmt yuv420p -g 60 -x264-params aq-mode=3:aq-strength=0.9:psy-rd=1.0,0.15 -pass 2 -passlogfile /tmp/x264_$l -c:a copy -shortest -movflags +faststart studio/intro_${l}_studio.mp4
ls -l studio/intro_${l}_studio.mp4
