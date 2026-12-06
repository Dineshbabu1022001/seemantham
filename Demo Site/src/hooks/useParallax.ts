import { useEffect } from 'react'

/** Parallax camera on full-height scenes, matching `--camera-y` / `--camera-scale` on `.a-bg`. */
export function useParallax() {
  useEffect(() => {
    const scenes = document.querySelectorAll<HTMLElement>('.a-scene, .a-rsvp')
    if (!scenes.length) return

    let raf = 0
    const update = () => {
      scenes.forEach((scene) => {
        const rect = scene.getBoundingClientRect()
        const vh = window.innerHeight
        if (rect.bottom < 0 || rect.top > vh) return
        const progress = (vh - rect.top) / (vh + rect.height)
        if (progress < 0.08 || progress > 0.92) {
          scene.style.setProperty('--camera-y', '0px')
          scene.style.setProperty('--camera-scale', '1.06')
          return
        }
        const y = (progress - 0.5) * 18
        const scale = 1.05 + Math.abs(progress - 0.5) * 0.03
        scene.style.setProperty('--camera-y', `${y}px`)
        scene.style.setProperty('--camera-scale', scale.toFixed(3))
      })
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}