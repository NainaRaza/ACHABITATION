#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
node scripts/check-syntax.mjs
node tests/frontend-smoke.test.mjs
node tests/frontend-expenses.test.mjs
node tests/frontend-ui-structure.test.mjs
node tests/frontend-flow.test.mjs
printf '%s\n' "Frontend smoke tests OK"
printf '%s\n' "Frontend expense domain tests OK"
printf '%s\n' "Frontend UI structure tests OK"
printf '%s\n' "Frontend flow tests OK"
