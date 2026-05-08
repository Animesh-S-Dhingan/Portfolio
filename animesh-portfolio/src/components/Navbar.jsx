import { useState, useEffect } from 'react'
import { useActiveSection } from '../hooks'

const NAV_LINKS = [
  { id: 'about',        label: 'About'        },
  { id: 'skills',       label: 'Skills'       },
  { id: 'experience',   label: 'Experience'   },
  { id: 'projects',     label: 'Projects'     },
  { id: 'education',    label: 'Education'    },
  { id: 'certifications', label: 'Certs'      },
  { id: 'contact',      label: 'Contact'      },
]
const NAV_IDS = NAV_LINKS.map(link => link.id)

export default function Navbar({ isDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useActiveSection(NAV_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#07111E]/90 backdrop-blur-xl border-b border-[#0AFFD2]/10 shadow-lg'
            : 'bg-white/90 backdrop-blur-xl border-b border-[#7B6CF8]/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-[64px]">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display font-bold text-xl tracking-tight"
        >
          <span className={isDark ? 'text-white' : 'text-[#0D1B2C]'}>ASD</span>
          <span className="text-[#0AFFD2]">.</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`nav-link text-sm font-medium transition-colors duration-200 ${
                active === id ? 'active' : ''
              } ${
                active === id
                  ? 'text-[#0AFFD2]'
                  : isDark
                    ? 'text-[#8B9EC8] hover:text-white'
                    : 'text-[#374868] hover:text-[#0D1B2C]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Resume CTA */}
          <a
            href="/resume.pdf"
            download
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold font-display bg-[#0AFFD2] text-[#07111E] hover:bg-[#00E8BC] transition-all duration-200 hover:shadow-[0_0_20px_rgba(10,255,210,0.35)]"
          >
            <span>Resume</span>
            <span className="text-xs">↓</span>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(p => !p)}
            className={`md:hidden w-9 h-9 flex flex-col justify-center items-center gap-1.5 ${
              isDark ? 'text-white' : 'text-[#0D1B2C]'
            }`}
            aria-label="Menu"
          >
            <span className={`block w-5 h-0.5 rounded-full transition-all duration-200 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            } ${isDark ? 'bg-white' : 'bg-[#0D1B2C]'}`} />
            <span className={`block w-5 h-0.5 rounded-full transition-all duration-200 ${
              menuOpen ? 'opacity-0' : ''
            } ${isDark ? 'bg-white' : 'bg-[#0D1B2C]'}`} />
            <span className={`block w-5 h-0.5 rounded-full transition-all duration-200 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            } ${isDark ? 'bg-white' : 'bg-[#0D1B2C]'}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={`md:hidden mobile-menu-enter border-t ${
          isDark
            ? 'bg-[#0D1B2C]/95 backdrop-blur-xl border-[#0AFFD2]/10'
            : 'bg-white/95 backdrop-blur-xl border-[#7B6CF8]/10'
        }`}>
          <nav className="flex flex-col py-4 px-5 gap-1">
            {NAV_LINKS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-left py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  active === id
                    ? 'text-[#0AFFD2] bg-[#0AFFD2]/10'
                    : isDark
                      ? 'text-[#8B9EC8] hover:text-white hover:bg-white/5'
                      : 'text-[#374868] hover:text-[#0D1B2C] hover:bg-[#EEF2FD]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
