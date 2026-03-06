import { useEffect } from 'react'

function ensureMeta(selector, attributes) {
  let node = document.head.querySelector(selector)

  if (!node) {
    node = document.createElement('meta')
    Object.entries(attributes).forEach(([key, value]) => {
      if (key !== 'content') {
        node.setAttribute(key, value)
      }
    })
    document.head.appendChild(node)
  }

  if (attributes.content) {
    node.setAttribute('content', attributes.content)
  }
}

function ensureCanonical(url) {
  let node = document.head.querySelector('link[rel="canonical"]')

  if (!node) {
    node = document.createElement('link')
    node.setAttribute('rel', 'canonical')
    document.head.appendChild(node)
  }

  node.setAttribute('href', url)
}

function Seo({ title, description, path = '/' }) {
  useEffect(() => {
    const site = 'Jawhar PP | Senior UX Designer'
    const pageTitle = title ? `${title} | Jawhar PP` : site
    const baseUrl = 'https://jawhar.me'
    const canonical = `${baseUrl}${path}`

    document.title = pageTitle

    ensureMeta('meta[name="description"]', {
      name: 'description',
      content: description
    })

    ensureMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: pageTitle
    })

    ensureMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description
    })

    ensureMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: path === '/' ? 'website' : 'article'
    })

    ensureMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonical
    })

    ensureMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: `${baseUrl}/og-cover.svg`
    })

    ensureMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image'
    })

    ensureMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: pageTitle
    })

    ensureMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description
    })

    ensureMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: `${baseUrl}/og-cover.svg`
    })

    ensureCanonical(canonical)
  }, [title, description, path])

  return null
}

export default Seo
