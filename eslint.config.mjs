// @ts-expect-error - no .dts
import { FlatCompat } from '@eslint/eslintrc'
import jsPlugin from '@eslint/js'
// @ts-expect-error - no .dts
import eslintConfigPrettier from 'eslint-config-prettier'
// import importPlugin from "eslint-plugin-import";
// // @ts-expect-error - no .dts
import jsdocPlugin from 'eslint-plugin-jsdoc'
import perfectionistPlugin from 'eslint-plugin-perfectionist'
// // @ts-expect-error - no .dts
// import tailwindPlugin from 'eslint-plugin-tailwindcss'
import react from 'eslint-plugin-react'
import sonarjsPlugin from 'eslint-plugin-sonarjs'
import globals from 'globals'

const compat = new FlatCompat({
    baseDirectory: import.meta.dirname,
})

const SOURCE_FILES = ['**/*.{ts,tsx,js,jsx,mjs,cjs}']

/** @type {import("eslint").Linter.Config} */
const ignores = {
    ignores: [
        '**/.next',
        '**/.turbo',
        '**/__snapshots__',
        '**/dist',
        '**/node_modules',
        '**/out',
        '**/vite.config.mjs.timestamp-*.mjs',
        'apps/docs/public/mockServiceWorker.js',
    ],
}

/** @type {import("eslint").Linter.Config[]} */
const presets = [
    jsPlugin.configs.recommended,
    // importPlugin.flatConfigs.recommended,
    sonarjsPlugin.configs.recommended,
    perfectionistPlugin.configs['recommended-natural'],
    // ...tailwindPlugin.configs['flat/recommended'],
    ...compat.extends('plugin:@typescript-eslint/recommended', 'plugin:react-hooks/recommended'),
    eslintConfigPrettier,
]

/** @type {import("eslint").Linter.Config} */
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
            projectService: true,
            tsconfigRootDir: import.meta.dirname,
        },
    },
    name: 'ui-kit/language',
    plugins: {
        react,
    },
    settings: {
        // "import/resolver": {
        //     node: true,
        //     typescript: true,
        // },
    },
}

/** @type {import("eslint").Linter.Config} */
const typescript = {
    files: SOURCE_FILES,
    name: 'ui-kit/typescript',
    rules: {
        // Interfaces name what they extend, and errors in them name the interface.
        '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
        '@typescript-eslint/consistent-type-imports': [
            'error',
            {
                prefer: 'type-imports',
            },
        ],
        '@typescript-eslint/no-confusing-non-null-assertion': 'error',
        '@typescript-eslint/no-deprecated': 'error',
        // Allows `interface CardProps extends HTMLProps<HTMLElement> {}`, to name it.
        '@typescript-eslint/no-empty-object-type': [
            'error',
            { allowInterfaces: 'with-single-extends' },
        ],
        '@typescript-eslint/no-explicit-any': 'error',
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

/** @type {import("eslint").Linter.Config} */
const javascript = {
    files: SOURCE_FILES,
    name: 'ui-kit/javascript',
    rules: {
        eqeqeq: ['error', 'smart'],
        // "import/namespace": "off",
        // "import/no-cycle": "error",
        // "import/no-duplicates": [
        //     "error",
        //     {
        //         considerQueryString: true,
        //     },
        // ],
        // "import/no-relative-packages": "error",
        'no-console': [
            'error',
            {
                allow: ['warn', 'error', 'info'],
            },
        ],
        'no-implicit-coercion': 'error',
        'no-useless-rename': [
            'error',
            {
                ignoreDestructuring: false,
                ignoreExport: false,
                ignoreImport: false,
            },
        ],
        'require-await': 'off',
        'sonarjs/no-redundant-boolean': 'error',
    },
}

/** @type {import("eslint").Linter.Config} */
const perfectionist = {
    files: SOURCE_FILES,
    name: 'ui-kit/perfectionist',
    rules: {
        'perfectionist/sort-interfaces': [
            'error',
            {
                customGroups: [],
                groupKind: 'mixed',
                groups: [],
                ignoreCase: false,
                ignorePattern: [],
                newlinesBetween: 'ignore',
                order: 'asc',
                partitionByComment: false,
                partitionByNewLine: false,
                specialCharacters: 'keep',
                type: 'alphabetical',
            },
        ],
        // "perfectionist/sort-modules": [
        //     "error",
        //     {
        //         customGroups: [
        //             {
        //                 anyOf: [
        //                     {
        //                         selector: "const",
        //                         modifiers: ["export"],
        //                     },
        //                 ],
        //                 groupName: "public-constants",
        //             },
        //             {
        //                 anyOf: [
        //                     {
        //                         selector: "const",
        //                     },
        //                 ],
        //                 groupName: "private-constants",
        //             },
        //         ],
        //         groups: [
        //             ["declare-enum", "enum"],
        //             "export-enum",
        //             [
        //                 "declare-interface",
        //                 "declare-type",
        //                 "interface",
        //                 "type",
        //             ],
        //             ["export-interface", "export-type"],
        //             ["declare-class", "class"],
        //             "export-class",
        //             [
        //                 "private-constants",
        //                 "public-constants",
        //             ],
        //             ["declare-function", "function"],
        //             "export-function",
        //         ],
        //         ignoreCase: false,
        //         newlinesBetween: "ignore",
        //         order: "asc",
        //         partitionByComment: false,
        //         partitionByNewLine: false,
        //         specialCharacters: "keep",
        //         type: "alphabetical",
        //     },
        // ],
        'perfectionist/sort-objects': [
            'error',
            {
                type: 'alphabetical',
            },
        ],
        'perfectionist/sort-variable-declarations': [
            'error',
            {
                ignoreCase: false,
                order: 'asc',
                partitionByComment: false,
                partitionByNewLine: false,
                specialCharacters: 'keep',
                type: 'alphabetical',
            },
        ],
    },
}

/** @type {import("eslint").Linter.Config} */
const tailwind = {
    files: SOURCE_FILES,
    name: 'ui-kit/tailwindcss',
    rules: {
        // 'tailwindcss/classnames-order': 'off',
        // 'tailwindcss/enforces-negative-arbitrary-values': 'error',
        // 'tailwindcss/enforces-shorthand': 'error',
        // 'tailwindcss/no-contradicting-classname': 'error',
        // 'tailwindcss/no-custom-classname': [
        //   'error',
        //   {
        //     callees: ['tv', 'twMerge'],
        //     whitelist: [
        //       'light',
        //       'dark',
        //       'text-inverted',
        //       'h-ui-element',
        //       'min-h-ui-element',
        //       'max-h-ui-element',
        //       'scrollbar-thin',
        //       'font-default',
        //       'font-title',
        //       'font-code',
        //       'subhead-bold',
        //       'subhead-regular',
        //     ],
        //   },
        // ],
    },
    settings: {
        // tailwindcss: {
        //   callees: ['tv', 'twMerge'],
        //   config: join(rootDir, './tailwind.config.ts'),
        // },
    },
}

/** @type {import("eslint").Linter.Config} */
const tests = {
    files: ['**/src/test/**/*.tsx', '**/*.test.*'],
    name: 'ui-kit/tests',
    rules: {
        'sonarjs/no-duplicate-string': 'off',
    },
}

/** @type {import("eslint").Linter.Config} */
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

// Props that many components share, and the one way each is described. Keep
// each on one line, as the rule compares a comment's text as written.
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

/** @type {import("eslint").Linter.Config} */
const jsdoc = {
    files: ['packages/components/src/**'],
    ignores: ['**/examples/**', '**/*.test.*'],
    name: 'ui-kit/jsdoc',
    plugins: { jsdoc: jsdocPlugin },
    rules: {
        // Tags the docs and editors don't know, such as `@note`, show as text.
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
        // Counts a type that a comment links to, such as `{@linkcode Menu}`, as
        // used, and reports links to names that don't exist.
        'jsdoc/no-undefined-types': 'error',
        // The docs show a component's comment as its page's description, and a
        // prop's in the props table. A props interface is described by its
        // component.
        'jsdoc/require-jsdoc': [
            'error',
            {
                contexts: [
                    'TSInterfaceBody > TSPropertySignature',
                    'TSInterfaceBody > TSMethodSignature',
                    'ExportNamedDeclaration > :matches(TSInterfaceDeclaration, TSTypeAliasDeclaration)[id.name!=/Props$/]',
                ],
                // Never insert an empty comment for someone to fill in.
                enableFixer: false,
                publicOnly: true,
                require: { ArrowFunctionExpression: true, FunctionDeclaration: true },
            },
        ],
    },
}

/** @type {import("eslint").Linter.Config} */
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
    tailwind,
    tests,
    components,
    jsdoc,
    examples,
]
