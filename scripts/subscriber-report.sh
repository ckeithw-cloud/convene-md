#!/bin/bash
# Monthly subscriber snapshot for convene.md.
# Invoked by ~/Library/LaunchAgents/com.medconf.subscribers.plist
#
# The API key lives OUTSIDE this repo, at ~/.config/convene/buttondown-token, so it can
# never be committed by accident. See marketing/subscribers/README.md to create one.
#
# WHY THIS RETRIES
# The 2026-12-01 run died with "getaddrinfo ENOTFOUND api.buttondown.com": launchd fired it
# at 08:40 on a Mac that had only just woken, before Wi-Fi had reconnected. Nothing was
# written, nothing surfaced, and a failed run looked exactly like a quiet month -- which is
# how six weeks of real subscriber growth came to be read as a flatline. So: wait for DNS,
# retry with backoff, and record EVERY attempt in runs.log, which sits under
# marketing/subscribers and is therefore committed alongside the snapshots themselves.

set -u

PROJECT_DIR="/Users/ckeithw/projects/convene-md"
LOG_FILE="$PROJECT_DIR/logs/subscribers.log"
RUNS_LOG="$PROJECT_DIR/marketing/subscribers/runs.log"
TOKEN_FILE="$HOME/.config/convene/buttondown-token"
NODE_BIN="$(command -v node || echo /opt/homebrew/bin/node)"
API_HOST="api.buttondown.com"

mkdir -p "$PROJECT_DIR/logs" "$PROJECT_DIR/marketing/subscribers"

# Seconds to wait before each attempt. Front-loaded, because a just-woken Mac normally has
# DNS within a minute or two; the long tail covers a laptop genuinely off-network for an
# hour. Total worst case about 66 minutes, which is well inside a monthly job's budget.
BACKOFF=(0 60 300 600 1200 1800)

note() { printf '%s\t%s\t%s\n' "$(date '+%Y-%m-%dT%H:%M:%S%z')" "$1" "$2" >> "$RUNS_LOG"; }

{
  echo ""
  echo "======================================================================"
  echo "Subscriber report: $(date '+%Y-%m-%d %H:%M:%S %Z')"
  echo "======================================================================"

  if [ ! -f "$TOKEN_FILE" ]; then
    echo "ERROR: no token at $TOKEN_FILE - see marketing/subscribers/README.md"
    note FAILED "no token at $TOKEN_FILE"
    exit 1
  fi

  cd "$PROJECT_DIR" || exit 1

  rc=1
  attempts=${#BACKOFF[@]}
  for i in $(seq 0 $((attempts - 1))); do
    wait=${BACKOFF[$i]}
    if [ "$wait" -gt 0 ]; then
      echo "waiting ${wait}s before attempt $((i + 1))/$attempts"
      sleep "$wait"
    fi
    # Resolve first. A DNS failure is the known cause and is worth telling apart in the log
    # from the API itself rejecting the key.
    if ! host "$API_HOST" >/dev/null 2>&1 && ! nslookup "$API_HOST" >/dev/null 2>&1; then
      echo "attempt $((i + 1))/$attempts: cannot resolve $API_HOST yet"
      continue
    fi
    "$NODE_BIN" scripts/subscriber-report.js
    rc=$?
    if [ $rc -eq 0 ]; then
      [ "$i" -gt 0 ] && note ok "report written on attempt $((i + 1))/$attempts" || note ok "report written"
      break
    fi
    echo "attempt $((i + 1))/$attempts: subscriber-report.js exited $rc"
  done

  if [ $rc -ne 0 ]; then
    echo "ERROR: all $attempts attempt(s) failed - report not written"
    note FAILED "all $attempts attempt(s) failed (last exit $rc); see logs/subscribers.log"
    osascript -e 'display notification "Subscriber report failed - see marketing/subscribers/runs.log" with title "convene.md"' >/dev/null 2>&1 || true
  fi

  # Commit so the history survives this machine. Only ever touches the subscribers
  # directory; never conferences.js or anything the other jobs own. runs.log lives there
  # too, so a FAILED run now lands in the repo instead of vanishing into a local log.
  if [ -n "$(git status --porcelain marketing/subscribers)" ]; then
    git add marketing/subscribers
    if [ $rc -eq 0 ]; then
      git commit -q -m "Monthly subscriber snapshot $(date '+%Y-%m')"
    else
      git commit -q -m "Subscriber report FAILED $(date '+%Y-%m-%d')"
    fi
    git push -q origin main && echo "pushed" || echo "WARN: push failed (committed locally)"
  else
    echo "no change to commit"
  fi

  echo "Done: $(date '+%H:%M:%S')"
} >> "$LOG_FILE" 2>&1

exit $rc
