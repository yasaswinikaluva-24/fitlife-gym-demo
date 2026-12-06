import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../utils/useReducedMotion'
import './Reveal.css'

/**
 * Lightweight IntersectionObserver wrapper for subtle section entrance
 * transitions. Renders immediately without motion when reduced-motion is active.
 */
export function Reveal({ children }) {
  const reducedMotion = useReducedMotion()
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (reducedMotion) return true
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return true
    }
    return false
  })

  useEffect(() => {
    if (reducedMotion || visible) return undefined
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reducedMotion, visible])

  return (
    <div
      ref={ref}
      className={`reveal ${visible || reducedMotion ? 'reveal--visible' : ''}`}
    >
      {children}
    </div>
  )
}
