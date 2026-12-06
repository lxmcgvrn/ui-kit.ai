import '@fontsource-variable/inter'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import { App } from './app'
import { worker } from './testing/mocks/browser'

const container = document.getElementById('root')
if (container == null) throw new Error('missing #root')

// The demo has no backend: the mock service worker answers every API call.
void worker.start({ onUnhandledRequest: 'bypass', quiet: true }).then(() => {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
})
