import Lenis from 'lenis'

let lenisInstance = null
let rafId = null
let revealObserver = null

export function useLenis() {
  const initLenis = () => {
    if (typeof window === 'undefined') return null

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!lenisInstance && !prefersReducedMotion) {
      lenisInstance = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.8
      })

      const raf = (time) => {
        lenisInstance?.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    }

    initRevealObserver(prefersReducedMotion)
    return lenisInstance
  }

  const initRevealObserver = (prefersReducedMotion = false) => {
    const targets = document.querySelectorAll('[data-reveal]')
    if (!targets.length) return

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'))
      return
    }

    if (revealObserver) revealObserver.disconnect()

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay')
            if (delay) {
              entry.target.style.transitionDelay = `${delay}ms`
            }
            entry.target.classList.add('is-revealed')
            revealObserver?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    targets.forEach((el) => revealObserver.observe(el))
  }

  const scrollTo = (hash, offset = -84) => {
    if (typeof window === 'undefined') return
    const target = typeof hash === 'string' ? document.querySelector(hash) : hash
    if (!target) return

    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset })
    } else {
      const elementPosition = target.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset + offset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const destroyLenis = () => {
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    if (lenisInstance) {
      lenisInstance.destroy()
      lenisInstance = null
    }
    if (revealObserver) {
      revealObserver.disconnect()
      revealObserver = null
    }
  }

  return {
    initLenis,
    scrollTo,
    destroyLenis
  }
}
