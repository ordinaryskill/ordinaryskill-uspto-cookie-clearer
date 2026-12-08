#!/bin/sh
# Copyright (C) 2026 Tilton Labs, LLC. SPDX-License-Identifier: GPL-3.0-only
set -eu

fail() {
    printf '%s\n' "$1" >&2
    exit 1
}

if ! command -v wslpath >/dev/null 2>&1 ||
   ! command -v cmd.exe >/dev/null 2>&1; then
    fail 'This script must run under Windows Subsystem for Linux (WSL).'
fi
case $(uname -r) in
    *[Mm]icrosoft*|*WSL*) ;;
    *) fail 'This script must run under Windows Subsystem for Linux (WSL).' ;;
esac

source_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)
command -v python3 >/dev/null 2>&1 || fail 'Python 3 is required to validate manifest.json.'
python3 -m json.tool "$source_dir/manifest.json" >/dev/null
for file in manifest.json popup.html popup.css popup.mjs clear-cookies.mjs; do
    test -f "$source_dir/$file" && test -r "$source_dir/$file" ||
        fail "Missing or unreadable extension file: $file"
done

windows_local=$(cmd.exe /d /c 'echo %LOCALAPPDATA%' 2>/dev/null) ||
    fail 'Could not read the Windows local application data folder.'
windows_local=$(printf '%s' "$windows_local" | tr -d '\r')
case "$windows_local" in
    [A-Za-z]:\\*) ;;
    *) fail 'Windows did not return an absolute local application data folder.' ;;
esac
local_dir=$(wslpath -u "$windows_local") ||
    fail 'Could not convert the Windows local application data folder.'
case "$local_dir" in
    /*) ;;
    *) fail 'The converted local application data folder is not an absolute path.' ;;
esac

destination="$local_dir/OrdinarySkill/uspto-cookie-clearer"
mkdir -p -- "$destination"
for file in manifest.json popup.html popup.css popup.mjs clear-cookies.mjs; do
    cp -f -- "$source_dir/$file" "$destination/$file"
done
printf 'Copied manifest.json, popup.html, popup.css, popup.mjs and clear-cookies.mjs to %s; reload the extension on the browser extensions page.\n' "$destination"
