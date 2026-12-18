#!/bin/bash
# usage: bash render_lang.sh <lang>  (run inside this folder)
l=$1; python3 make_intro.py spec_st4_$l.json st4_$l.mp4 && python3 make_audio.py st4_$l.mp4.tl.json st4_$l.wav && ffmpeg -v error -y -i st4_$l.mp4.v.mp4 -i st4_$l.wav -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart st4_${l}_final.mp4
