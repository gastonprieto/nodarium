import { StrictMode } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { playUrlForLegacyHash } from './legacyLink'

// An old shared link (`/#g=…`) belongs to the playground: go there before drawing the landing.
const target = playUrlForLegacyHash(window.location.hash, window.location.search)
if (target) {
  window.location.replace(target)
} else {
  void import('./Landing').then(({ Landing }) => {
    // The static text in index.html is for crawlers and the first paint: the landing takes its place.
    document.getElementById('static-fallback')?.remove()
    // The kit's layout is body > header.nav, main, footer.closing: the landing renders into <body>
    // itself through a portal, from a root that is never attached to the page.
    createRoot(document.createElement('div')).render(
      <StrictMode>{createPortal(<Landing />, document.body)}</StrictMode>,
    )
  })
}
