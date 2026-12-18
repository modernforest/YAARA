#!/bin/bash
# full regression: every version. usage: bash run_all.sh > /tmp/runall.log
cd /home/claude
B=/home/user/yaara/tools/build
VS="en il ma sa es pt ka ru ja el it de tr fr ko hr"
echo $VS | tr " " "\n" | xargs -P4 -I{} sh -c 'timeout 400 python3 '$B'/flow_all.py {} > /tmp/flow_{}.log 2>&1'
for v in $VS; do echo "=== flow_all $v"; grep -v "^W:" /tmp/flow_$v.log | tail -14; done
echo "=== flow_he"; timeout 300 python3 $B/flow_all.py he /home/claude/yaara/index.html 2>&1 | tail -14
echo "=== price2 sylvia"; timeout 1500 python3 $B/price2test.py /home/claude/sylall/index.html $VS 2>&1 | grep -E "FAIL|^FAILS|errs \['"
echo "=== price2 he"; timeout 300 python3 $B/price2test.py /home/claude/yaara/index.html he 2>&1 | grep -E "FAIL|^FAILS"
echo "=== price2 ka-artifact"; timeout 300 python3 $B/price2test.py /home/claude/sylka/index.html ka en 2>&1 | grep -E "FAIL|^FAILS"
for v in he en il ru tr; do echo "=== gate $v"; timeout 200 python3 $B/gatetest.py $v 2>&1 | tail -8; done
for v in he en il ru tr de; do echo "=== buy $v"; timeout 200 python3 $B/buytest.py $v 2>&1 | tail -4; done
echo "=== start"; timeout 600 python3 $B/starttest.py $VS 2>&1 | tail -40
echo "=== prem"; timeout 900 python3 $B/premtest.py $VS 2>&1 | grep -E "card|errs"
echo "=== switch"; timeout 200 python3 $B/switchtest.py 2>&1 | tail -4
for v in en il tr; do echo "=== today $v"; timeout 200 python3 $B/tdtest.py $v 2>&1 | tail -6; echo "--- low"; timeout 200 python3 $B/tdlow.py $v 2>&1 | tail -6; done
echo "=== today he"; timeout 200 python3 $B/tdtest.py he /home/claude/yaara/index.html 2>&1 | tail -6
echo DONE
