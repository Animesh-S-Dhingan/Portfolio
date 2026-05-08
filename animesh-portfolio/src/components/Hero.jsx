import { useTypingEffect } from '../hooks'
import { personal } from '../data/portfolioData'

const TYPING_WORDS = [
  'Backend Developer',
  'AI Enthusiast',
  'Django Engineer',
  'RAG Builder',
  'Python Craftsman',
]

const SOCIAL_LINKS = [
  { label: 'Email',    icon: '✉️', href: `mailto:${personal.email}`,   title: personal.email    },
  { label: 'GitHub',   icon: '🐙', href: personal.github,              title: 'GitHub Profile'  },
  { label: 'LinkedIn', icon: '💼', href: personal.linkedin,            title: 'LinkedIn Profile'},
]

export default function Hero({ isDark }) {
  const typed = useTypingEffect(TYPING_WORDS)

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-grid ${
        isDark ? 'bg-[#07111E]' : 'bg-[#F4F7FF]'
      }`}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 ${
          isDark ? 'bg-[#0AFFD2]' : 'bg-[#7B6CF8]'
        }`} />
        <div className={`absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full blur-[120px] opacity-15 ${
          isDark ? 'bg-[#7B6CF8]' : 'bg-[#0AFFD2]'
        }`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px] opacity-5 ${
          isDark ? 'bg-[#FF8C42]' : 'bg-[#FF8C42]'
        }`} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">

        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono mb-8
          border border-[#0AFFD2]/20 bg-[#0AFFD2]/5 text-[#0AFFD2]">
          <span className="w-2 h-2 rounded-full bg-[#0AFFD2] dot-pulse" />
          Open to new opportunities
        </div>

        {/* Name */}
        <h1 className={`font-display font-extrabold leading-none tracking-tight mb-4 ${
          isDark ? 'text-white' : 'text-[#07111E]'
        }`}
          style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)' }}
        >
          {personal.name.split(' ').map((word, i) => (
            <span key={i} className={i === 1 ? 'text-gradient-teal' : ''}>{word} </span>
          ))}
        </h1>

        {/* Dynamic typing title */}
        <div className="flex items-center justify-center gap-2 mb-6 h-10">
          <span className={`font-mono text-lg sm:text-xl font-medium ${
            isDark ? 'text-[#0AFFD2]' : 'text-[#7B6CF8]'
          }`}>
            {typed}
            <span className="cursor-blink">|</span>
          </span>
        </div>

        {/* Tagline */}
        <p className={`text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10 ${
          isDark ? 'text-[#8B9EC8]' : 'text-[#374868]'
        }`}>
          {personal.tagline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-display font-semibold text-sm
              bg-[#0AFFD2] text-[#07111E] hover:bg-[#00E8BC] transition-all duration-200
              hover:shadow-[0_0_30px_rgba(10,255,210,0.4)] active:scale-95"
          >
            View My Projects →
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className={`w-full sm:w-auto px-7 py-3.5 rounded-xl font-display font-semibold text-sm
              border transition-all duration-200 active:scale-95 ${
                isDark
                  ? 'border-[#0AFFD2]/25 text-[#0AFFD2] hover:bg-[#0AFFD2]/10'
                  : 'border-[#7B6CF8]/40 text-[#7B6CF8] hover:bg-[#7B6CF8]/8'
              }`}
          >
            Get In Touch
          </button>
        </div>

        {/* Social quick links */}
        <div className="flex items-center justify-center gap-4">
          {SOCIAL_LINKS.map(({ label, icon, href, title }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noreferrer"
              title={title}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
                border transition-all duration-200 hover:-translate-y-0.5 card-glow ${
                  isDark
                    ? 'border-white/10 bg-white/5 text-[#8B9EC8] hover:text-white hover:border-[#0AFFD2]/30'
                    : 'border-[#0D1B2C]/10 bg-white text-[#374868] hover:text-[#0D1B2C] hover:border-[#7B6CF8]/30'
                }`}
            >
              <span className="text-base">{icon}</span>
              <span className="hidden sm:block">{label}</span>
            </a>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-[-140px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className={`text-xs font-mono ${isDark ? 'text-[#4A5E7A]' : 'text-[#8B9EC8]'}`}>scroll</span>
          <div className={`w-0.5 h-8 rounded-full ${isDark ? 'bg-[#4A5E7A]' : 'bg-[#8B9EC8]'}`} />
        </div>
      </div>
    </section>
  )
}
