import { useEffect, useRef, useState } from 'react'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useCountUp(target, { duration = 1900, decimals = 0, startOnVisible = true } = {}) {
  const [value, setValue] = useState(startOnVisible ? 0 : target)
  const ref = useRef(null)
  const frameRef = useRef(0)
  const startedRef = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    function run() {
      if (startedRef.current) return
      startedRef.current = true

      if (prefersReducedMotion()) {
        setValue(target)
        return
      }

      const start = performance.now()
      const step = (now) => {
        const elapsed = now - start
        const progress = Math.min(1, elapsed / duration)
        const eased = 1 - Math.pow(1 - progress, 3)
        const factor = Math.pow(10, decimals)
        setValue(Math.round(target * eased * factor) / factor)
        if (progress < 1) frameRef.current = requestAnimationFrame(step)
      }
      frameRef.current = requestAnimationFrame(step)
    }

    if (!startOnVisible || typeof IntersectionObserver === 'undefined') {
      run()
      return () => cancelAnimationFrame(frameRef.current)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run()
            observer.disconnect()
          }
        })
      },
      { threshold: 0.35 }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frameRef.current)
    }
  }, [target, duration, decimals, startOnVisible])

  return [value, ref]
}

export default useCountUp
