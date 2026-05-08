import { useState, useEffect, useRef } from 'react'

// ─── useScrollReveal ──────────────────────────────────────────────────────────
export function useScrollReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

// ─── useActiveSection ─────────────────────────────────────────────────────────
export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0])

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollAnchor = window.scrollY + 96
      let current = sectionIds[0]

      sectionIds.forEach(id => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollAnchor) {
          current = id
        }
      })

      setActive(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [sectionIds])

  return [active, setActive]
}

// ─── useTypingEffect ──────────────────────────────────────────────────────────
export function useTypingEffect(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIdx]
    const delay = deleting ? speed / 2 : speed

    const timer = setTimeout(() => {
      if (!deleting && charIdx === word.length) {
        setTimeout(() => setDeleting(true), pause)
        return
      }
      if (deleting && charIdx === 0) {
        setDeleting(false)
        setWordIdx(i => (i + 1) % words.length)
        return
      }
      setDisplay(word.substring(0, charIdx + (deleting ? -1 : 1)))
      setCharIdx(i => i + (deleting ? -1 : 1))
    }, delay)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}
