#!/bin/bash
# renders the studio cut for the given languages, each capped at the size of its current in-app film (MB)
declare -A CAP=([en]=14.67 [ar]=14.44 [es]=14.60 [pt]=14.55 [ka]=14.84 [ru]=14.71 [ja]=18.57 [el]=18.57 [it]=18.30 [de]=18.60 [tr]=18.33 [fr]=18.66 [ko]=18.39 [hr]=18.24)
for l in "$@"; do bash render_studio.sh $l ${CAP[$l]} > studio/log_$l.txt 2>&1 && echo "OK $l $(stat -c %s studio/intro_${l}_studio.mp4)" || echo "FAIL $l"; done
