import { vi } from 'vitest'

import './vitest.setup.css'

// Examples that show today's date get the same day on every run.
vi.useFakeTimers({ toFake: ['Date'] })
vi.setSystemTime(new Date('2026-06-15T12:00:00Z'))
