import { render } from '@testing-library/react'
import { expect, test } from 'vitest'

import { Tree, TreeItem } from './tree'

/** The two chevrons of the first row, in DOM order: leading, then trailing. */
function chevrons(container: HTMLElement): [Element, Element] {
  const [leading, trailing] = container.querySelectorAll('button[slot="chevron"]')
  if (leading == null || trailing == null) {
    throw new Error('Expected a chevron on each side of the row')
  }

  return [leading, trailing]
}

function renderTree(expandIconPosition?: 'left' | 'right') {
  return render(
    <Tree
      aria-label='Files'
      expandIconPosition={expandIconPosition}
    >
      <TreeItem
        id='src'
        textValue='src'
        title='src'
      >
        <TreeItem
          id='index'
          textValue='index.ts'
          title='index.ts'
        />
      </TreeItem>
    </Tree>
  )
}

test('the chevron leads each row by default', () => {
  const { container } = renderTree()

  const [leading, trailing] = chevrons(container)
  expect(getComputedStyle(leading).display).not.toBe('none')
  expect(getComputedStyle(trailing).display).toBe('none')
})

test('expandIconPosition=right trails each row instead', () => {
  const { container } = renderTree('right')

  const [leading, trailing] = chevrons(container)
  expect(getComputedStyle(leading).display).toBe('none')
  expect(getComputedStyle(trailing).display).not.toBe('none')
})

/** The guide columns of the row titled `title`, outermost first. */
function railsOf(container: HTMLElement, title: string): (string | undefined)[] {
  const row = [...container.querySelectorAll('[role="row"]')].find((element) => element.textContent === title)
  if (row == null) throw new Error(`Expected a row titled ${title}`)

  return [...row.querySelectorAll<HTMLElement>('[data-rail]')].map((rail) => rail.dataset.rail)
}

test('guide lines branch to each child and round off at the last', () => {
  const { container } = render(
    <Tree
      aria-label='Files'
      defaultExpandedKeys={['a', 'b', 'b1', 'c', 'c1']}
    >
      <TreeItem
        id='a'
        textValue='a'
        title='a'
      >
        <TreeItem
          id='a1'
          textValue='a1'
          title='a1'
        />
      </TreeItem>
      <TreeItem
        id='b'
        textValue='b'
        title='b'
      >
        <TreeItem
          id='b1'
          textValue='b1'
          title='b1'
        >
          <TreeItem
            id='b1x'
            textValue='b1x'
            title='b1x'
          />
        </TreeItem>
        <TreeItem
          id='b2'
          textValue='b2'
          title='b2'
        />
      </TreeItem>
      <TreeItem
        id='c'
        textValue='c'
        title='c'
      >
        <TreeItem
          id='c1'
          textValue='c1'
          title='c1'
        >
          <TreeItem
            id='c1x'
            textValue='c1x'
            title='c1x'
          />
        </TreeItem>
      </TreeItem>
    </Tree>
  )

  expect(railsOf(container, 'a')).toEqual([])
  expect(railsOf(container, 'a1')).toEqual(['elbow'])
  expect(railsOf(container, 'b1')).toEqual(['tee'])
  expect(railsOf(container, 'b1x')).toEqual(['pipe', 'elbow'])
  expect(railsOf(container, 'b2')).toEqual(['elbow'])
  expect(railsOf(container, 'c1')).toEqual(['elbow'])
  expect(railsOf(container, 'c1x')).toEqual(['blank', 'elbow'])
})
