#!/bin/bash
# run-gates.sh slug... : runs gates 4 at a time, logs to /tmp/gates-<slug>.log
cd /home/claude/pw
run() { NO_PROXY=localhost,127.0.0.1 timeout 1500 node gates.mjs http://localhost:3200 $1 /mnt/project-files/components-20/screens/$1 /tmp/gates-$1.json > /tmp/gates-$1.log 2>&1; }
N=0; for s in "$@"; do run $s & N=$((N+1)); if [ $N -ge 4 ]; then wait -n; N=$((N-1)); fi; done; wait
echo all-done
