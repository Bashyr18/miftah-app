#!/bin/bash
# Everything that must stay true before a build is trusted. Needs the dev server on 5191 for the browser check.
cd "$(dirname "$0")/.."
node tools/checks.js
node tools/cdp.js tools/e2e-honesty.js build/e2e
node tools/cdp.js tools/reader-regression.js build/e2e
node tools/cdp.js tools/teach-screens.js build/e2e
