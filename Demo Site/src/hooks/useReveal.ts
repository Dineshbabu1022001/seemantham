import { useEffect } from 'react'

/** Mirrors the original site's IntersectionObserver reveal for `.a-reveal` elements. */
export function useReveal(dependencyKey?: string) {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.a-reveal')
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-seen')
          }
        })
      },
      { threshold: 0.22, rootMargin: '0px 0px -8% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [dependencyKey])
}