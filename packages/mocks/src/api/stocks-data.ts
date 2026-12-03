import type { StockWatchlistItem } from '../generated'

const SEED_ROWS: StockWatchlistItem[] = [
  {
    id: 'AAPL',
    name: 'Apple Inc.',
    percent_change: 1.2,
    price_close: 150.75,
    price_high: 152.3,
    price_open: 149.5,
  },
  {
    id: 'MSFT',
    name: 'Microsoft Corp.',
    percent_change: -0.5,
    price_close: 299.1,
    price_high: 301.0,
    price_open: 298.0,
  },
  {
    id: 'AMZN',
    name: 'Amazon.com Inc.',
    percent_change: 0.8,
    price_close: 3450.0,
    price_high: 3475.0,
    price_open: 3420.0,
  },
  {
    id: 'GOOGL',
    name: 'Alphabet Inc.',
    percent_change: 1.5,
    price_close: 2800.5,
    price_high: 2825.0,
    price_open: 2780.0,
  },
  {
    id: 'TSLA',
    name: 'Tesla Inc.',
    percent_change: -2.1,
    price_close: 720.0,
    price_high: 735.0,
    price_open: 710.0,
  },
  {
    id: 'FB',
    name: 'Facebook Inc.',
    percent_change: 0.3,
    price_close: 355.0,
    price_high: 360.0,
    price_open: 350.0,
  },
  {
    id: 'NVDA',
    name: 'NVIDIA Corp.',
    percent_change: 2.0,
    price_close: 220.0,
    price_high: 225.0,
    price_open: 215.0,
  },
  {
    id: 'PYPL',
    name: 'PayPal Holdings Inc.',
    percent_change: -1.0,
    price_close: 275.0,
    price_high: 280.0,
    price_open: 270.0,
  },
  {
    id: 'NFLX',
    name: 'Netflix Inc.',
    percent_change: 1.8,
    price_close: 590.0,
    price_high: 600.0,
    price_open: 580.0,
  },
  {
    id: 'ADBE',
    name: 'Adobe Inc.',
    percent_change: 0.7,
    price_close: 650.0,
    price_high: 655.0,
    price_open: 640.0,
  },
  {
    id: 'INTC',
    name: 'Intel Corp.',
    percent_change: -0.4,
    price_close: 55.0,
    price_high: 56.0,
    price_open: 54.5,
  },
  {
    id: 'CSCO',
    name: 'Cisco Systems Inc.',
    percent_change: 1.1,
    price_close: 60.0,
    price_high: 61.0,
    price_open: 59.0,
  },
  {
    id: 'ORCL',
    name: 'Oracle Corp.',
    percent_change: 0.9,
    price_close: 90.0,
    price_high: 92.0,
    price_open: 88.0,
  },
  {
    id: 'CRM',
    name: 'Salesforce.com Inc.',
    percent_change: 1.4,
    price_close: 250.0,
    price_high: 255.0,
    price_open: 245.0,
  },
  {
    id: 'QCOM',
    name: 'Qualcomm Inc.',
    percent_change: -0.7,
    price_close: 140.0,
    price_high: 142.0,
    price_open: 138.0,
  },
  {
    id: 'AMD',
    name: 'Advanced Micro Devices Inc.',
    percent_change: 2.5,
    price_close: 110.0,
    price_high: 112.0,
    price_open: 108.0,
  },
  {
    id: 'IBM',
    name: 'International Business Machines Corp.',
    percent_change: -1.2,
    price_close: 145.0,
    price_high: 147.0,
    price_open: 143.0,
  },
  {
    id: 'UBER',
    name: 'Uber Technologies Inc.',
    percent_change: 0.6,
    price_close: 45.0,
    price_high: 46.0,
    price_open: 44.0,
  },
]

const NAME_PREFIXES = ['Apex', 'Borealis', 'Cobalt', 'Delta', 'Ember', 'Falcon', 'Granite', 'Harbor', 'Ion', 'Juniper']

const NAME_SUFFIXES = ['Systems', 'Dynamics', 'Holdings', 'Labs', 'Networks', 'Energy', 'Capital', 'Robotics', 'Foods', 'Logistics']

const GENERATED_SUFFIX_COUNT = 9

/** A small seeded generator, so every load of the mock serves the same rows. */
function createSequence(seed: number): () => number {
  let state = seed
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

const roundTo = (value: number, places: number): number => Number(value.toFixed(places))

function generateRows(): StockWatchlistItem[] {
  const next = createSequence(20_240_601)

  return NAME_SUFFIXES.slice(0, GENERATED_SUFFIX_COUNT).flatMap((suffix) =>
    NAME_PREFIXES.map((prefix) => {
      const priceOpen = roundTo(20 + next() * 980, 2)
      const priceClose = roundTo(priceOpen * (1 + (next() - 0.5) * 0.08), 2)
      const priceHigh = roundTo(Math.max(priceOpen, priceClose) * (1 + next() * 0.02), 2)

      return {
        id: `${prefix.slice(0, 2)}${suffix.slice(0, 2)}`.toUpperCase(),
        name: `${prefix} ${suffix} Inc.`,
        percent_change: roundTo(((priceClose - priceOpen) / priceOpen) * 100, 2),
        price_close: priceClose,
        price_high: priceHigh,
        price_open: priceOpen,
      }
    })
  )
}

/** Today's handful of well-known tickers first, then generated rows. */
export const STOCKS: readonly StockWatchlistItem[] = [...SEED_ROWS, ...generateRows()]
