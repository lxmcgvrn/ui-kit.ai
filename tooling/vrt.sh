#!/bin/sh
# Compares the examples with their baselines in the arm64 Playwright image CI uses,
# since fonts render differently on macOS. `pnpm vrt -u` updates the baselines.
set -eu

IMAGE=mcr.microsoft.com/playwright:v1.66.0-noble
ROOT=$(git rev-parse --show-toplevel)

docker run --rm --init --ipc=host --platform linux/arm64 \
    -v "$ROOT:/src" -v ui-kit-pnpm-store:/pnpm-store -e VRT=1 "$IMAGE" \
    bash -c '
        set -eu
        git config --global --add safe.directory /src
        mkdir /work && cd /src
        git ls-files -z --cached --others --exclude-standard |
            while IFS= read -r -d "" f; do [ -e "$f" ] && printf "%s\0" "$f"; done |
            xargs -0 cp --parents -t /work
        cd /work
        npm install --global --silent pnpm@10.6.3
        pnpm install --frozen-lockfile --store-dir /pnpm-store --reporter silent
        pnpm --filter @ui-kit.ai/theme gen > /dev/null
        status=0
        pnpm vitest run --project examples:browser "$@" || status=$?
        for dir in __screenshots__ .vitest-attachments; do
            rm -rf "/src/packages/examples/$dir"
            if [ -d "packages/examples/$dir" ]; then cp -r "packages/examples/$dir" /src/packages/examples/; fi
        done
        exit $status
    ' vrt "$@"
