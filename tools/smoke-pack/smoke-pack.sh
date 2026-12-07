#!/usr/bin/env bash
#
# Pack the library exactly as it would be published, install the tarball into a
# throwaway project and import it.
#
# This is the guard-rail for dependency drift: in the workspace the library
# imports its private sibling package (`@ui-kit.ai/mocks`) and resolves anything
# a workspace link can reach, so a runtime import that should have been a
# `dependency` can resolve during local development. A real
# install from the tarball has no such safety net, so this catches it.
#
# Requires `pnpm build:lib` (or `pnpm build`) to have run first.

set -euo pipefail

# The repo root is the nearest parent holding pnpm-workspace.yaml.
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
while [ ! -f "$ROOT/pnpm-workspace.yaml" ]; do
    if [ "$ROOT" = "/" ]; then
        echo "smoke:pack: no pnpm-workspace.yaml found above this script." >&2
        exit 1
    fi
    ROOT="$(dirname "$ROOT")"
done
PKG_DIR="$ROOT/packages/components"
PKG_NAME="$(node -p "require('$PKG_DIR/package.json').name")"

if [ ! -f "$PKG_DIR/dist/components/index.js" ]; then
    echo "smoke:pack: dist/components/index.js is missing — run 'pnpm build:lib' first." >&2
    exit 1
fi

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "smoke:pack: packing $PKG_NAME"
(cd "$PKG_DIR" && pnpm pack --pack-destination "$TMP" >/dev/null)

TARBALL="$(find "$TMP" -maxdepth 1 -name '*.tgz' | head -n 1)"
if [ -z "$TARBALL" ]; then
    echo "smoke:pack: 'pnpm pack' produced no tarball." >&2
    exit 1
fi

# Nothing but `dist` and the package metadata ships.
UNEXPECTED="$(tar -tzf "$TARBALL" | grep -Ev '^package/(dist/|package\.json$|README|LICENSE)' || true)"
if [ -n "$UNEXPECTED" ]; then
    echo "smoke:pack: unexpected files in the tarball:" >&2
    echo "$UNEXPECTED" >&2
    exit 1
fi

# The private workspace packages must not be runtime requirements.
tar -xzOf "$TARBALL" package/package.json | node -e "
    const pkg = JSON.parse(require('node:fs').readFileSync(0, 'utf8'))
    for (const field of ['dependencies', 'peerDependencies', 'optionalDependencies']) {
        for (const name of ['@ui-kit.ai/mocks']) {
            if (pkg[field]?.[name] !== undefined) {
                console.error('smoke:pack: ' + field + ' lists ' + name)
                process.exit(1)
            }
        }
    }
"

CONSUMER="$TMP/consumer"
mkdir -p "$CONSUMER"
cd "$CONSUMER"

echo "smoke:pack: installing tarball into a scratch project"
npm init -y >/dev/null
npm install --no-audit --no-fund --loglevel=error "$TARBALL" >/dev/null

INSTALLED="$CONSUMER/node_modules/$PKG_NAME"

for file in "dist/components/index.js" "dist/components/index.d.ts" "dist/react-hook-form/index.js" "dist/react-hook-form/index.d.ts" "dist/style.css" "dist/theme.css" "package.json"; do
    if [ ! -f "$INSTALLED/$file" ]; then
        echo "smoke:pack: '$file' is missing from the installed package." >&2
        exit 1
    fi
done

if grep -rEq "@ui-kit\.ai/mocks" "$INSTALLED/dist" --include='*.js' --include='*.d.ts'; then
    echo "smoke:pack: the built output imports a private workspace package." >&2
    exit 1
fi

echo "smoke:pack: resolving subpath exports"
node --input-type=module -e "
    import { createRequire } from 'node:module'
    const require = createRequire('$CONSUMER/index.js')
    require.resolve('$PKG_NAME/style.css')
    require.resolve('$PKG_NAME/theme.css')
    require.resolve('$PKG_NAME/package.json')
"

echo "smoke:pack: importing $PKG_NAME"
node --input-type=module -e "
    const mod = await import('$PKG_NAME')
    if (typeof mod.Button !== 'function') {
        throw new Error('Expected a Button export from $PKG_NAME')
    }
"

# `react-hook-form` is an optional peer dependency: the install above left it
# out, so the main entry has to import without it, and nothing outside the
# subpath may reach for it.
if [ -e "$CONSUMER/node_modules/react-hook-form" ]; then
    echo "smoke:pack: react-hook-form was installed without being asked for." >&2
    exit 1
fi

if grep -rl "react-hook-form" "$INSTALLED/dist" | grep -v "^$INSTALLED/dist/react-hook-form/"; then
    echo "smoke:pack: a file outside dist/react-hook-form imports react-hook-form." >&2
    exit 1
fi

# The subpath resolves to its own files, with no copy of a base component.
if ls "$INSTALLED/dist/react-hook-form" | grep -Eq '^(input|text-field|select|button)(\.|$)'; then
    echo "smoke:pack: dist/react-hook-form carries its own copy of a base component." >&2
    exit 1
fi

# Type-check the tarball the way a strict consumer would.
#
# `skipLibCheck: false` is the point: it forces TypeScript to actually load and
# check every `.d.ts` the published types reach for. A type that leaks in from a
# package whose typings live in *our* `devDependencies` (`@types/*` that the
# consumer never installs) resolves fine in this repo but breaks here.
echo "smoke:pack: type-checking $PKG_NAME as a strict consumer"

# ES2023: the newest `@internationalized/number` that react-aria-components
# resolves to refers to `Intl.NumberRangeFormatPart`, which ES2022 lacks.
cat > "$CONSUMER/tsconfig.json" <<'JSON'
{
    "compilerOptions": {
        "jsx": "react-jsx",
        "lib": ["DOM", "DOM.Iterable", "ES2023"],
        "module": "ESNext",
        "moduleResolution": "bundler",
        "noEmit": true,
        "skipLibCheck": false,
        "strict": true,
        "target": "ES2022"
    },
    "include": ["consumer.ts"]
}
JSON

cat > "$CONSUMER/consumer.ts" <<TS
// A side-effect import of the stylesheet subpath, the way the installation
// guide tells consumers to pull it in. TypeScript resolves the subpath through
// the exports map but does not type-check CSS.
import '$PKG_NAME/style.css'

import type { ButtonProps, CodeBlockProps, MarkdownProps } from '$PKG_NAME'

import { Button, CodeBlock, Markdown } from '$PKG_NAME'

export const components = [Button, CodeBlock, Markdown]

export type PublicProps = [ButtonProps, CodeBlockProps, MarkdownProps]
TS

echo "smoke:pack: installing typescript + react types into the scratch project"
npm install --no-audit --no-fund --loglevel=error \
    typescript@5 @types/react@19 >/dev/null

./node_modules/.bin/tsc --project tsconfig.json

echo "smoke:pack: installing react-hook-form next to the tarball"
npm install --no-audit --no-fund --loglevel=error react-hook-form@7 >/dev/null

echo "smoke:pack: importing $PKG_NAME/react-hook-form"
node --input-type=module -e "
    const mod = await import('$PKG_NAME/react-hook-form')
    for (const name of ['Form', 'FormTextField']) {
        if (typeof mod[name] !== 'function') {
            throw new Error('Expected a ' + name + ' export from $PKG_NAME/react-hook-form')
        }
    }
"

cat > "$CONSUMER/consumer-react-hook-form.ts" <<TS
import type { FormProps, FormTextFieldProps } from '$PKG_NAME/react-hook-form'

import { Form, FormTextField } from '$PKG_NAME/react-hook-form'

export const components = [Form, FormTextField]

export type PublicProps = [FormProps, FormTextFieldProps]
TS

sed -i.bak 's#"include": \["consumer.ts"\]#"include": ["consumer.ts", "consumer-react-hook-form.ts"]#' tsconfig.json

echo "smoke:pack: type-checking $PKG_NAME/react-hook-form as a strict consumer"
./node_modules/.bin/tsc --project tsconfig.json

echo "smoke:pack: OK"
