import { expect, test } from 'vitest'

import { toMarkdown } from './markdown'

test.each([
    ['only what is in main', '<nav>Docs</nav><main><h1>Button</h1></main>', '# Button\n'],
    [
        'the code of a demo, but not the demo or its controls',
        '<main><div role="tablist"><div role="tab">Preview</div><div role="tab">Code</div></div><a href="/source" aria-label="View source"><svg></svg></a><div data-demo><p>Save</p></div><button>Copy</button><pre><code class="block language-tsx"><span>&lt;Button&gt;</span>\n<span>  Save</span></code></pre></main>',
        '```tsx\n<Button>\n  Save\n```\n',
    ],
    [
        'a props table, as an interface',
        '<main><dl data-component="Meter">' +
            '<div><dt><code>children</code></dt><dd><pre><code>| ReactNode\n| (() =&gt; ReactNode)</code></pre></dd><dd>Required</dd></div>' +
            '<div><dt><code>aria-label</code></dt><dd><pre><code>string</code></pre></dd><dd>Default: <code>"Level"</code></dd><dd><p>Names <code>Meter</code>.</p></dd></div>' +
            '</dl></main>',
        [
            '```ts',
            'interface MeterProps {',
            '  children:',
            '    | ReactNode',
            '    | (() => ReactNode)',
            '  /**',
            '   * Names `Meter`.',
            '   * @default "Level"',
            '   */',
            "  'aria-label'?: string",
            '}',
            '```',
            '',
        ].join('\n'),
    ],
])('keeps %s', (_, html, markdown) => {
    expect(toMarkdown(html)).toBe(markdown)
})

test('throws when the page has no main', () => {
    expect(() => toMarkdown('<p>Hello</p>')).toThrow('no <main>')
})
