import { useEffect, useRef, useState } from 'react'

/**
 * Custom cursor — replaces the default cursor with a premium dot + ring.
 * Falls back gracefully on touch devices.
 */
export default function useCursor() {
  const dotRef   = useRef(null)
  const ringRef  = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  const mouse = useRef({ x: 0, y: 0 })
  const ring  = useRef({ x: 0, y: 0 })
  const raf   = useRef(null)

  useEffect(() => {
    const isMobile = window.matchMedia('(hover: none)').matches
    if (isMobile) return

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }

    const lerp = (a, b, t) => a + (b - a) * t
    const animate = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.1)
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.1)
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ring.current.x}px, ${ring.current.y}px)`
      }
      raf.current = requestAnimationFrame(animate)
    }

    const onEnter = (e) => {
      const el = e.target
      if (!(el instanceof Element)) return
      if (
        el.tagName === 'A' ||
        el.tagName === 'BUTTON' ||
        el.closest('a') ||
        el.closest('button') ||
        el.dataset?.cursor === 'hover'
      ) {
        setIsHovering(true)
      }
    }
    const onLeave = () => setIsHovering(false)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseenter', onEnter, true)
    document.addEventListener('mouseleave', onLeave, true)
    raf.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseenter', onEnter, true)
      document.removeEventListener('mouseleave', onLeave, true)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return { dotRef, ringRef, isHovering }
}

