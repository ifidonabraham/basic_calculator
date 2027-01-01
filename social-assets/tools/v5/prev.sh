#!/bin/sh
# quick look at one frame per shot:  sh prev.sh SLUG out.png [fraction of the shot, .8]
cd "$(dirname "$0")"; ~/w/bin/python - "$1" "${3:-.8}" > /tmp/ts <<'P'
import sys, importlib; n, k = sys.argv[1], float(sys.argv[2]); sys.argv = ['x', 'none']; sys.path.insert(0, '.'); F = importlib.import_module(n).F; e = [q[0] for q in F.shots[1:]] + [F.TOTAL]
print(",".join(f"{q[0] + (b - q[0]) * k:.2f}" for q, b in zip(F.shots, e)))
P
~/w/bin/python $1.py stills $(cat /tmp/ts) $2
