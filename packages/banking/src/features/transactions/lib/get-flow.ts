import type { TransactionKind } from '~/types/api'

/** Money in, money out, or neither, when it stays with the customer. */
export function getFlow(kind: TransactionKind): 'in' | 'out' | undefined {
    switch (kind) {
        case 'fx':
        case 'internal':
            return undefined
        case 'pay_in':
        case 'return':
            return 'in'
        case 'pay_out':
            return 'out'
        default:
            return kind satisfies never
    }
}
