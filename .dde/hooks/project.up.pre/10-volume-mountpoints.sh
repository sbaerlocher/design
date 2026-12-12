#!/usr/bin/env sh
# Pre-create the mountpoint of the anonymous node_modules volume as the host
# user; otherwise Docker creates it as root in the bind mount and host-side
# tools (lefthook, `git worktree remove`) fail with EACCES.
set -eu
cd "$(dirname "$0")/../../.."
mkdir -p node_modules
