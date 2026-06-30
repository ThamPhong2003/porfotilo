import { useEffect, useRef } from 'react'

export default function useScrollRevealItems(selector = '.reveal') {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const items = container.querySelectorAll(selector)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          } else {
            entry.target.classList.remove('revealed')
          }
        })
      },
      { threshold: 0.1 }
    )

    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return ref
}
