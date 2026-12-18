#!/bin/bash
# QA per film: size vs cap, duration, loudness, freezes, black gaps, contact sheet
declare -A CAP=([he]=18.40 [en]=14.67 [ar]=14.44 [es]=14.60 [pt]=14.55 [ka]=14.84 [ru]=14.71 [ja]=18.57 [el]=18.57 [it]=18.30 [de]=18.60 [tr]=18.33 [fr]=18.66 [ko]=18.39 [hr]=18.24)
for l in "$@"; do f=studio/intro_${l}_studio.mp4
 sz=$(stat -c %s $f); d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
 r=$(ffmpeg -hide_banner -i $f -vf "freezedetect=n=0.002:d=1.2,blackdetect=d=0.8:pix_th=0.04" -af ebur128=peak=true -f null - 2>&1)
 I=$(echo "$r" | grep -E "^\s+I:" | tail -1 | awk '{print $2}'); P=$(echo "$r" | grep -E "Peak:" | tail -1 | awk '{print $2}')
 fz=$(echo "$r" | grep -c freeze_start); bk=$(echo "$r" | grep -c black_start)
 ok=$(python3 -c "print('OK' if $sz<=${CAP[$l]}*1e6 else 'OVER')")
 echo "$l size=$sz cap=${CAP[$l]}MB $ok dur=$d I=$I peak=$P freezes=$fz black=$bk"
 ffmpeg -v error -y -i $f -vf "fps=1,scale=180:-1,tile=10x10" /tmp/qa/sheet_$l%d.png
done
