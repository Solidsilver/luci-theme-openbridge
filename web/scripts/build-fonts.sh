#!/usr/bin/env bash
# Regenerate src/fonts/*.woff2 from the Noto Sans shipped with OpenBridge.
# Only needed when that font changes; the results are committed. Requires `uv`.
#
# One file per script: browsers download only the ones a page's text needs.
# Together they cover every script the source font has for LuCI's translations.

set -euo pipefail

WEB_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$WEB_DIR/node_modules/@oicl/openbridge-webcomponents/dist/NotoSans.ttf"
OUT="$WEB_DIR/src/fonts"

subset() {
	uvx --from 'fonttools[woff]==4.60.1' pyftsubset "$SRC" \
		--output-file="$OUT/NotoSans-$1.woff2" --flavor=woff2 \
		--unicodes="$2" \
		--layout-features='kern,mark,mkmk,ccmp,locl,liga,tnum,ss04'
}

# Keep these ranges in step with the @font-face rules in src/styles/tokens.css
subset latin 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212,U+FEFF,U+FFFD' &
subset latin-ext 'U+0100-0130,U+0132-0151,U+0154-024F,U+0259,U+0300-036F,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0' &
subset cyrillic 'U+0400-052F,U+2116' &
subset greek 'U+0370-03FF,U+1F00-1FFF' &
fail=0
for job in $(jobs -p); do wait "$job" || fail=1; done
exit "$fail"
