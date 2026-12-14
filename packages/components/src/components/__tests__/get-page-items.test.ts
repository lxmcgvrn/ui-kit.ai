import { describe, expect, it } from 'vitest'

import { getPageItems } from '../pagination'

describe('getPageItems', () => {
    it('lists nothing when there are no pages', () => {
        expect(getPageItems({ page: 1, pageCount: 0 })).toEqual([])
    })
    it('lists a single page', () => {
        expect(getPageItems({ page: 1, pageCount: 1 })).toEqual([1])
    })
    it('lists every page when they fit without an ellipsis', () => {
        expect(getPageItems({ page: 3, pageCount: 5 })).toEqual([1, 2, 3, 4, 5])
    })
    it('lists every page at the largest count that still fits', () => {
        expect(getPageItems({ page: 4, pageCount: 7 })).toEqual([1, 2, 3, 4, 5, 6, 7])
    })
    it('collapses the end from the first page', () => {
        expect(getPageItems({ page: 1, pageCount: 20 })).toEqual([
            1,
            2,
            3,
            4,
            5,
            'ellipsis-end',
            20,
        ])
    })
    it('keeps the end collapsed while the current page is near the start', () => {
        expect(getPageItems({ page: 4, pageCount: 20 })).toEqual([
            1,
            2,
            3,
            4,
            5,
            'ellipsis-end',
            20,
        ])
    })
    it('collapses both sides in the middle', () => {
        expect(getPageItems({ page: 10, pageCount: 20 })).toEqual([
            1,
            'ellipsis-start',
            9,
            10,
            11,
            'ellipsis-end',
            20,
        ])
    })
    it('collapses both sides as soon as the current page leaves the start block', () => {
        expect(getPageItems({ page: 5, pageCount: 20 })).toEqual([
            1,
            'ellipsis-start',
            4,
            5,
            6,
            'ellipsis-end',
            20,
        ])
    })
    it('collapses the start from the last page', () => {
        expect(getPageItems({ page: 20, pageCount: 20 })).toEqual([
            1,
            'ellipsis-start',
            16,
            17,
            18,
            19,
            20,
        ])
    })
    it('keeps the start collapsed while the current page is near the end', () => {
        expect(getPageItems({ page: 17, pageCount: 20 })).toEqual([
            1,
            'ellipsis-start',
            16,
            17,
            18,
            19,
            20,
        ])
    })
    it('keeps the same length as the current page moves', () => {
        const lengths = Array.from(
            { length: 20 },
            (_, index) => getPageItems({ page: index + 1, pageCount: 20 }).length
        )

        expect(new Set(lengths)).toEqual(new Set([7]))
    })
    it('never replaces a single page with an ellipsis', () => {
        expect(getPageItems({ page: 5, pageCount: 8 })).toEqual([
            1,
            'ellipsis-start',
            4,
            5,
            6,
            7,
            8,
        ])
    })
    it('shows no siblings with a sibling count of 0', () => {
        expect(getPageItems({ page: 10, pageCount: 20, siblingCount: 0 })).toEqual([
            1,
            'ellipsis-start',
            10,
            'ellipsis-end',
            20,
        ])
    })
    it('collapses the end with a sibling count of 0 near the start', () => {
        expect(getPageItems({ page: 1, pageCount: 20, siblingCount: 0 })).toEqual([
            1,
            2,
            3,
            'ellipsis-end',
            20,
        ])
    })
    it('lists every page with a sibling count of 0 when five fit', () => {
        expect(getPageItems({ page: 1, pageCount: 5, siblingCount: 0 })).toEqual([1, 2, 3, 4, 5])
    })
    it('shows two siblings on each side with a sibling count of 2', () => {
        expect(getPageItems({ page: 10, pageCount: 20, siblingCount: 2 })).toEqual([
            1,
            'ellipsis-start',
            8,
            9,
            10,
            11,
            12,
            'ellipsis-end',
            20,
        ])
    })
    it('collapses the end with a sibling count of 2 near the start', () => {
        expect(getPageItems({ page: 1, pageCount: 20, siblingCount: 2 })).toEqual([
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            'ellipsis-end',
            20,
        ])
    })
    it('lists every page with a sibling count of 2 when nine fit', () => {
        expect(getPageItems({ page: 5, pageCount: 9, siblingCount: 2 })).toEqual([
            1, 2, 3, 4, 5, 6, 7, 8, 9,
        ])
    })
    it('treats a negative sibling count as 0', () => {
        expect(getPageItems({ page: 10, pageCount: 20, siblingCount: -3 })).toEqual(
            getPageItems({ page: 10, pageCount: 20, siblingCount: 0 })
        )
    })
    it('clamps a page below the range to the first page', () => {
        expect(getPageItems({ page: -4, pageCount: 20 })).toEqual(
            getPageItems({ page: 1, pageCount: 20 })
        )
    })
    it('clamps a page above the range to the last page', () => {
        expect(getPageItems({ page: 99, pageCount: 20 })).toEqual(
            getPageItems({ page: 20, pageCount: 20 })
        )
    })
})
