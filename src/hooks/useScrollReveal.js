import { useEffect, useRef } from 'react'

/**
 * Scroll-triggered reveal using IntersectionObserver + MutationObserver.
 * Safely re-initializes on component mount and reveals elements already
 * within or above the viewport (e.g. after returning from sub-routes).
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

    const observeAll = () => {
      const els = document.querySelectorAll('.reveal:not(.visible)')
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight + 60) {
          el.classList.add('visible')
        } else {
          observer.observe(el)
        }
      })
    }

    observeAll()

    const mutationObserver = new MutationObserver(() => {
      observeAll()
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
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
