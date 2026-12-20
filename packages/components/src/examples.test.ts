import { expect, test } from 'vitest'

// `check:visual` reports a missing baseline, but not one left behind by a
// removed example. Focus screenshots are left out, as their tests name them.
test('baselines match the examples', () => {
    const examples = Object.keys(import.meta.glob('./components/*/examples/*.tsx'))
    const baselines = Object.keys(import.meta.glob('../__screenshots__/*/*/{dark,light}.png'))
    const expected = examples.flatMap((file) =>
        ['dark', 'light'].map(
            (scheme) =>
                `../__screenshots__/${file.replace(/(^\.\/components\/)|(examples\/)|(\.tsx$)/g, '')}/${scheme}.png`
        )
    )
    baselines.sort()
    expected.sort()
    expect(baselines).toEqual(expected)
})
