import { useEffect, useRef, useState } from 'react'

/* ─── Premium Framer Motion Variants ───
 * Reveal: opacity + translateY + scale(0.95 → 1)
 * Easing: easeOut (smooth, unhurried)
 * Stagger: 0.1–0.15s between children
 * Duration: 0.4–0.8s
 * 60fps: animate ONLY transform / opacity
 */

export const fadeInUp = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

/* Stagger containers — premium timing */
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

export const staggerContainerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

export const viewportOnce = { once: true, margin: '-100px' }

/* ─── Lenis Smooth Scroll ─── */

let lenisInstance = null
let rafId = null

/** Блокировка прокрутки: лайтбокс галереи */
export function lockScroll() {
  if (typeof document === 'undefined') return
  if (lenisInstance) lenisInstance.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = ''
  if (lenisInstance) lenisInstance.start()
}

export function useLenis() {
  const lenisRef = useRef(null)

  useEffect(() => {
    let mounted = true
    let cancelled = false

    // Пользователю с reduced-motion плавный скролл не нужен — оставляем нативный
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const initLenis = async () => {
      try {
        const Lenis = (await import('lenis')).default
        // Компонент мог размонтироваться, пока грузился чанк
        if (!mounted || cancelled) return

        const lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.5,
        })

        lenisInstance = lenis
        lenisRef.current = lenis

        const raf = (time) => {
          if (cancelled) return
          lenis.raf(time)
          rafId = requestAnimationFrame(raf)
        }

        rafId = requestAnimationFrame(raf)
      } catch (err) {
        console.error('Lenis init error:', err)
      }
    }

    initLenis()

    return () => {
      mounted = false
      cancelled = true
      // Останавливаем цикл: раньше raf крутился вечно на уничтоженном экземпляре
      if (rafId) cancelAnimationFrame(rafId)
      rafId = null
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
      }
      if (lenisInstance) {
        lenisInstance = null
      }
    }
  }, [])

  return lenisRef
}

/**
 * Плавный переход к секции через Lenis (а не нативный scrollIntoView,
 * который конфликтует с Lenis). Lenis сам учитывает scroll-margin-top
 * секции, поэтому offset под фиксированную шапку не нужен.
 */
export function scrollToSection(id, offset = 0) {
  const el = document.getElementById(id)
  if (!el) return

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration: 1.1 })
    return
  }

  el.scrollIntoView({
    behavior:
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    block: 'start',
  })
}

/* ─── Counter Animation Hook ─── */

export function useCountUp(end, duration = 2200, start = 0) {
  const [count, setCount] = useState(start)
  const [inView, setInView] = useState(false)
  const ref = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          setInView(true)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return

    let frame = 0
    let startTime = null
    const startVal = start

    function animate(timestamp) {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(startVal + (end - startVal) * eased)

      setCount(current)

      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [inView, end, duration, start])

  return { count, ref }
}
