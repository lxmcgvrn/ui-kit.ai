// @ts-expect-error - no .dts
import { FlatCompat } from '@eslint/eslintrc'
import jsPlugin from '@eslint/js'
// @ts-expect-error - no .dts
import eslintConfigPrettier from 'eslint-config-prettier'
import jsdocPlugin from 'eslint-plugin-jsdoc'
import perfectionistPlugin from 'eslint-plugin-perfectionist'
import react from 'eslint-plugin-react'
import sonarjsPlugin from 'eslint-plugin-sonarjs'
import globals from 'globals'

const compat = new FlatCompat({
    baseDirectory: import.meta.dirname,
})

const SOURCE_FILES = ['**/*.{ts,tsx,js,jsx,mjs,cjs}']

/** @type {import('eslint').Linter.FlatConfig} */
const ignores = {
    ignores: [
        '**/.next',
        '**/.turbo',
        '**/__snapshots__',
        '**/dist',
        '**/next-env.d.ts',
        '**/node_modules',
        '**/out',
        '**/vite.config.mjs.timestamp-*.mjs',
        'apps/docs/public/mockServiceWorker.js',
    ],
}

/** @type {import('eslint').Linter.FlatConfig[]} */
const presets = [
    jsPlugin.configs.recommended,
    sonarjsPlugin.configs.recommended,
    perfectionistPlugin.configs['recommended-natural'],
    ...compat.extends('plugin:@typescript-eslint/recommended', 'plugin:react-hooks/recommended'),
    eslintConfigPrettier,
]

/** @type {import('eslint').Linter.FlatConfig} */
const language = {
    languageOptions: {
        globals: {
            ...globals.browser,
            ...globals.node,
        },
        parserOptions: {
            ecmaFeatures: {
                jsx: true,
            },
            // In no `tsconfig.json`, as its MDX nodes have no types.
            projectService: { allowDefaultProject: ['apps/docs/rehype-article.mjs'] },
            tsconfigRootDir: import.meta.dirname,
        },
    },
    name: 'ui-kit/language',
    plugins: {
        react,
    },
}

/** @type {import('eslint').Linter.FlatConfig} */
const typescript = {
    files: SOURCE_FILES,
    name: 'ui-kit/typescript',
    rules: {
        '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
        '@typescript-eslint/consistent-type-imports': 'error',
        '@typescript-eslint/no-confusing-non-null-assertion': 'error',
        '@typescript-eslint/no-deprecated': 'error',
        '@typescript-eslint/no-empty-object-type': [
            'error',
            { allowInterfaces: 'with-single-extends' },
        ],
        '@typescript-eslint/no-misused-promises': 'error',
        '@typescript-eslint/no-non-null-assertion': 'error',
        '@typescript-eslint/no-unnecessary-condition': 'error',
        '@typescript-eslint/no-unused-vars': [
            'error',
            {
                args: 'all',
                argsIgnorePattern: '^_',
                caughtErrors: 'all',
                caughtErrorsIgnorePattern: '^_',
                destructuredArrayIgnorePattern: '^_',
                ignoreRestSiblings: true,
                varsIgnorePattern: '^_',
            },
        ],
        '@typescript-eslint/prefer-nullish-coalescing': 'error',
        '@typescript-eslint/require-await': 'error',
        '@typescript-eslint/strict-boolean-expressions': 'error',
        '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
}

/** @type {import('eslint').Linter.FlatConfig} */
const javascript = {
    files: SOURCE_FILES,
    name: 'ui-kit/javascript',
    rules: {
        eqeqeq: ['error', 'smart'],
        'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
        'no-implicit-coercion': 'error',
        'no-useless-rename': 'error',
    },
}

/** @type {import('eslint').Linter.FlatConfig} */
const perfectionist = {
    files: SOURCE_FILES,
    name: 'ui-kit/perfectionist',
    rules: {
        'perfectionist/sort-interfaces': ['error', { ignoreCase: false, type: 'alphabetical' }],
        'perfectionist/sort-objects': ['error', { type: 'alphabetical' }],
        'perfectionist/sort-variable-declarations': [
            'error',
            { ignoreCase: false, type: 'alphabetical' },
        ],
    },
}

/** @type {import('eslint').Linter.FlatConfig} */
const tests = {
    files: ['**/src/test/**/*.tsx', '**/*.test.{ts,tsx}'],
    name: 'ui-kit/tests',
    rules: {
        'sonarjs/no-duplicate-string': 'off',
    },
}

/** @type {import('eslint').Linter.FlatConfig} */
const components = {
    files: ['packages/components/**'],
    name: 'ui-kit/components',
    rules: {
        'no-restricted-syntax': [
            'error',
            {
                message:
                    'Use single quotes in Tailwind arbitrary values: the build escapes double quotes.',
                selector: 'Literal[value=/-\\[[^\\]]*"/]',
            },
            {
                message: 'Take `ref` as a prop: React 19 no longer needs `forwardRef`.',
                selector:
                    ":matches(CallExpression[callee.name='forwardRef'], CallExpression[callee.property.name='forwardRef'])",
            },
        ],
        'react/display-name': ['error', { checkContextObjects: true, ignoreTranspilerName: true }],
    },
}

/** How each prop that many components share is described, word for word. */
const SHARED_PROPS = {
    className:
        'The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the element.',
    intent: 'The [intent](https://ui-kit.ai/docs/getting-started/theme#intent-api) to express, which restyles the element in its semantic color.',
    isBorderless:
        "Whether to hide the field's border, such as when it sits inside another bordered element.",
    ref: "A [ref](https://react.dev/learn/manipulating-the-dom-with-refs) to the element's DOM node.",
    showCheckmarkOnSelected: 'Whether to show a checkmark next to the selected options.',
    slotLeft:
        'A decorative element, such as an icon, before the content, with less padding on that side.',
    slotRight:
        'A decorative element, such as an icon, after the content, with less padding on that side.',
}

/** @type {import('eslint').Linter.FlatConfig} */
const jsdoc = {
    files: ['packages/components/src/**'],
    ignores: ['**/examples/**', '**/*.test.*'],
    name: 'ui-kit/jsdoc',
    plugins: { jsdoc: jsdocPlugin },
    rules: {
        'jsdoc/check-tag-names': ['error', { typed: true }],
        'jsdoc/multiline-blocks': ['error', { noSingleLineBlocks: true }],
        'jsdoc/no-restricted-syntax': [
            'error',
            {
                contexts: Object.entries(SHARED_PROPS).map(([name, description]) => ({
                    comment: `JsdocBlock:not([description=${JSON.stringify(description)}])`,
                    context: `TSPropertySignature[key.name='${name}']`,
                    message: `Describe \`${name}\` as: ${description}`,
                })),
            },
        ],
        // Also counts a name that `{@linkcode}` links to as used.
        'jsdoc/no-undefined-types': 'error',
        'jsdoc/require-jsdoc': [
            'error',
            {
                contexts: [
                    'TSInterfaceBody > TSPropertySignature',
                    'TSInterfaceBody > TSMethodSignature',
                    'ExportNamedDeclaration > :matches(TSInterfaceDeclaration, TSTypeAliasDeclaration)[id.name!=/Props$/]',
                ],
                enableFixer: false,
                publicOnly: true,
                require: { ArrowFunctionExpression: true, FunctionDeclaration: true },
            },
        ],
    },
}

/** @type {import('eslint').Linter.FlatConfig} */
const examples = {
    files: ['packages/components/src/components/*/examples/**'],
    name: 'ui-kit/examples',
    rules: {
        'no-restricted-imports': [
            'error',
            {
                patterns: [
                    {
                        group: ['./*', '../*'],
                        message: 'Import from `@ui-kit.ai/components`, as readers copy this code.',
                    },
                ],
            },
        ],
        'react/display-name': 'off',
    },
}

export default [
    ignores,
    ...presets,
    language,
    typescript,
    javascript,
    perfectionist,
    tests,
    components,
    jsdoc,
    examples,
]
