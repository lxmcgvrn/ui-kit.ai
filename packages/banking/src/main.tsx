import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import { App } from './app'
import { worker } from './testing/mocks/browser'

const container = document.getElementById('root')
if (container == null) throw new Error('missing #root')

// The demo has no backend: the mock service worker answers every API call.
// Render either way, so a worker that fails to start still shows the app.
void worker
    .start({ onUnhandledRequest: 'bypass', quiet: true })
    .catch((error: unknown) => {
        console.error(error)
    })
    .finally(() => {
        createRoot(container).render(
            <StrictMode>
                <App />
            </StrictMode>
        )
    })
