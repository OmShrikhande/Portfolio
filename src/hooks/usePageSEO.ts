import { useEffect } from 'react'

interface SEOProps {
  title: string
  description?: string
  canonicalUrl?: string
  ogType?: string
  ogImage?: string
}

export function usePageSEO({
  title,
  description = 'Official portfolio of Om Shrikhande — Full-Stack Software Engineer & System Architect. Building high-throughput WebRTC streaming, algorithmic MT5 trading bots, and 52+ open-source GitHub repositories.',
  canonicalUrl,
  ogType = 'website',
  ogImage = 'https://omshrikhande.work.gd/images/om-og-card.jpg',
}: SEOProps) {
  useEffect(() => {
    // 1. Update document title
    document.title = title

    // 2. Helper to set or create meta tag
    const setMetaTag = (attribute: string, value: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${value}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, value)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    // 3. Update primary description
    setMetaTag('name', 'description', description)

    // 4. Update Open Graph meta tags
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:type', ogType)
    setMetaTag('property', 'og:image', ogImage)

    // 5. Update Twitter Card meta tags
    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', description)
    setMetaTag('name', 'twitter:image', ogImage)

    // 6. Update Canonical Link
    if (canonicalUrl) {
      setMetaTag('property', 'og:url', canonicalUrl)
      let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
      if (!canonicalLink) {
        canonicalLink = document.createElement('link')
        canonicalLink.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalLink)
      }
      canonicalLink.setAttribute('href', canonicalUrl)
    }
  }, [title, description, canonicalUrl, ogType, ogImage])
}
