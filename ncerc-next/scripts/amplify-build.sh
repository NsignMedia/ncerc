#!/usr/bin/env bash
set -uo pipefail

echo "=== AMPLIFY_BUILD_MARKER v1 ==="
echo "PWD=$(pwd)"
echo "GIT_HEAD=$(git rev-parse HEAD 2>/dev/null || echo unknown)"
echo "NODE=$(node -v)"
echo "FD_SOFT_BEFORE=$(ulimit -Sn)"
echo "FD_HARD=$(ulimit -Hn)"

HARD="$(ulimit -Hn)"
TARGET=65536
if [ "$HARD" != "unlimited" ] && [ "$HARD" -lt "$TARGET" ]; then
  TARGET="$HARD"
fi
ulimit -Sn "$TARGET" || echo "FD_LIMIT_CHANGE_FAILED"
echo "FD_SOFT_AFTER=$(ulimit -Sn)"

# Background monitor: open descriptors and limit for every node process
(
  while true; do
    for p in $(pgrep node || true); do
      n=$(ls "/proc/$p/fd" 2>/dev/null | wc -l)
      lim=$(grep "open files" "/proc/$p/limits" 2>/dev/null | awk '{print $4"/"$5}')
      echo "FD_MONITOR pid=$p open=$n soft/hard=$lim"
    done
    sleep 3
  done
) &
MON_PID=$!
trap 'kill $MON_PID 2>/dev/null || true' EXIT

npx @aws-amplifygen3/adapter-nextjs
EXIT_CODE=$?
echo "ADAPTER_EXIT_CODE=$EXIT_CODE"
exit $EXIT_CODE