import { useEffect, useRef } from 'react'

/**
 * Scroll-triggered reveal using IntersectionObserver.
 * Avoids forced reflows and global body MutationObserver overhead:
 * IntersectionObserver asynchronously reports intersection without layout reads,
 * and a targeted observer on #work handles filtered project cards.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const observeTargets = (root = document) => {
      const els = root.querySelectorAll('.reveal:not(.visible)')
      els.forEach((el) => observer.observe(el))
    }

    observeTargets()

    const workSection = document.getElementById('work')
    let workObserver = null
    if (workSection) {
      workObserver = new MutationObserver(() => observeTargets(workSection))
      workObserver.observe(workSection, { childList: true, subtree: true })
    }

    return () => {
      observer.disconnect()
      workObserver?.disconnect()
    }
  }, [])
}

/**
 * Returns a ref. When attached to an element, fires callback with
 * { scrollY, progress } whenever the user scrolls while element is in view.
 */
export function useParallax(callback, speed = 0.5) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handler = () => {
      const rect = el.getBoundingClientRect()
      const progress = 1 - rect.bottom / (window.innerHeight + rect.height)
      callback({ scrollY: window.scrollY, progress })
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [callback, speed])
  return ref
}
