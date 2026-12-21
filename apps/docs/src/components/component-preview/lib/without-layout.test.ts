import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from 'vitest'

import { withoutLayout } from './without-layout'

const COMPONENTS = path.join(
    import.meta.dirname,
    '../../../../node_modules/@ui-kit.ai/components/src/components'
)

const examples = globSync('*/examples/*.tsx', { cwd: COMPONENTS })

test('finds the examples', () => {
    expect(examples.length).toBeGreaterThan(100)
})

test.each(examples)('%s lays itself out with the element it returns', (file) => {
    expect(() => withoutLayout(readFileSync(path.join(COMPONENTS, file), 'utf8'))).not.toThrow()
})

test('throws for an example without a layout element', () => {
    const source = `export default function Example() {
    return <Button>Save</Button>
}
`
    expect(() => withoutLayout(source)).toThrow('An example returns one element')
})

test('throws for a layout element that is not the one the example returns', () => {
    const source = `export default function Example() {
    return (
        <Card>
            <div className='flex gap-2' data-example-layout>
                <Button>Save</Button>
            </div>
        </Card>
    )
}
`
    expect(() => withoutLayout(source)).toThrow('An example returns one element')
})

test('throws for a layout element with props other than a className', () => {
    const source = `export default function Example() {
    return (
        <div className='flex gap-2' data-example-layout role='group'>
            <Button>Save</Button>
        </div>
    )
}
`
    expect(() => withoutLayout(source)).toThrow('no props but a `className`')
})
