#!/bin/zsh

# Double-click this file on macOS to launch Ledger Calculator.
set -e

cd "$(dirname "$0")"

if command -v node >/dev/null 2>&1; then
    node serve.js &
elif command -v python3 >/dev/null 2>&1; then
    python3 -m http.server 4173 &
else
    osascript -e 'display alert "Ledger Calculator" message "Install Node.js or Python 3, then try again."'
    exit 1
fi

server_pid=$!
sleep 1
open "http://127.0.0.1:4173"
wait "$server_pid"
