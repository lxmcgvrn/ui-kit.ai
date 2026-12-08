#!/usr/bin/env node
import { register } from 'tsx/esm/api'

// Runs the TypeScript source with the tsx this package depends on.
register()
await import('./css-weight.js')
