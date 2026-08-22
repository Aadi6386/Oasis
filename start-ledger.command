#!/bin/zsh

# Double-click this file on macOS to launch Ledger Calculator locally.
set -e
cd "$(dirname "$0")"

if command -v node >/dev/null 2>&1; then
    node_bin="$(command -v node)"
elif [[ -x "/Users/sid/.local/node-v24.19.0-darwin-arm64/bin/node" ]]; then
    # Local Node installation used by this workspace when Node is not on PATH.
    node_bin="/Users/sid/.local/node-v24.19.0-darwin-arm64/bin/node"
else
    node_bin=""
fi

if [[ -n "$node_bin" ]]; then
    "$node_bin" serve.js &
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
