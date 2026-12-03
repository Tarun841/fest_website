import { useEffect } from 'react'

/** Sets the document title and meta description for a page (SEO + a11y). */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ZEITGEIST’26` : 'ZEITGEIST’26 — A National-Level Technical Carnival'
    const meta = document.querySelector('meta[name="description"]')
    if (meta && description) meta.setAttribute('content', description)
  }, [title, description])
}
