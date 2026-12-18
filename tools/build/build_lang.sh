set -e
cd /home/claude/gh/yaara/tools && python3 loc.py $1 >/dev/null && python3 $1_post.py && python3 /tmp/ins_lang.py $1 && python3 /tmp/fixpw.py && bash /tmp/rebuild.sh
