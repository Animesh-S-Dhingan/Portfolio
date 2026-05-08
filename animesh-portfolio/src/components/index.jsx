// ─── About.jsx ────────────────────────────────────────────────────────────────
import { useScrollReveal } from '../hooks'
import { about } from '../data/portfolioData'

export function About({ isDark }) {
  const ref = useScrollReveal()
  return (
    <section id="about" ref={ref} className={`section-reveal py-24 ${isDark ? 'bg-[#07111E]' : 'bg-[#F4F7FF]'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader isDark={isDark} label="about.me" title="Who I Am" accent="teal" />
        <div className="grid md:grid-cols-2 gap-12 mt-12">
          <div className="space-y-5">
            {about.bio.map((p, i) => (
              <p key={i} className={`leading-relaxed ${isDark ? 'text-[#8B9EC8]' : 'text-[#374868]'}`}>{p}</p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {about.highlights.map(({ icon, label, value }) => (
              <div key={label} className={`p-5 rounded-2xl border card-glow ${
                isDark ? 'bg-[#0D1B2C] border-[#0AFFD2]/10' : 'bg-white border-[#7B6CF8]/12 shadow-sm'
              }`}>
                <div className="text-2xl mb-3">{icon}</div>
                <p className={`text-xs font-mono mb-1 ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>{label}</p>
                <p className={`text-sm font-semibold font-display ${isDark ? 'text-white' : 'text-[#0D1B2C]'}`}>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Skills.jsx ───────────────────────────────────────────────────────────────
import { useScrollReveal as useReveal2 } from '../hooks'
import { skills } from '../data/portfolioData'

const ACCENT_MAP = {
  teal:   { bar: 'bg-[#0AFFD2]', glow: 'shadow-[0_0_10px_rgba(10,255,210,0.4)]', text: 'text-[#0AFFD2]', border: 'border-[#0AFFD2]/15' },
  violet: { bar: 'bg-[#7B6CF8]', glow: 'shadow-[0_0_10px_rgba(123,108,248,0.4)]', text: 'text-[#7B6CF8]', border: 'border-[#7B6CF8]/15' },
  amber:  { bar: 'bg-[#FF8C42]', glow: 'shadow-[0_0_10px_rgba(255,140,66,0.4)]',  text: 'text-[#FF8C42]', border: 'border-[#FF8C42]/15'  },
}

function SkillBar({ name, level, icon, color, isDark }) {
  const a = ACCENT_MAP[color] || ACCENT_MAP.teal
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <span className="flex items-center gap-2 text-sm font-medium">
          <span>{icon}</span>
          <span className={isDark ? 'text-[#C8D8F0]' : 'text-[#0D1B2C]'}>{name}</span>
        </span>
        <span className={`text-xs font-mono ${a.text}`}>{level}%</span>
      </div>
      <div className={`h-1.5 rounded-full ${isDark ? 'bg-[#162640]' : 'bg-[#E0E8FA]'}`}>
        <div
          className={`h-1.5 rounded-full skill-bar-fill ${a.bar} ${a.glow}`}
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}

export function Skills({ isDark }) {
  const ref = useReveal2()
  return (
    <section id="skills" ref={ref} className={`section-reveal py-24 ${isDark ? 'bg-[#0D1B2C]' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader isDark={isDark} label="tech.stack" title="Skills & Tools" accent="violet" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {skills.map(({ category, color, items }) => {
            const a = ACCENT_MAP[color] || ACCENT_MAP.teal
            return (
              <div key={category} className={`p-6 rounded-2xl border ${isDark ? `bg-[#111F30] ${a.border}` : `bg-[#F4F7FF] ${a.border} border-opacity-30`}`}>
                <h3 className={`font-display font-semibold text-sm mb-5 ${a.text}`}>{category}</h3>
                {items.map(skill => (
                  <SkillBar key={skill.name} {...skill} color={color} isDark={isDark} />
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Experience.jsx ───────────────────────────────────────────────────────────
import { useScrollReveal as useReveal3 } from '../hooks'
import { experience } from '../data/portfolioData'

export function Experience({ isDark }) {
  const ref = useReveal3()
  return (
    <section id="experience" ref={ref} className={`section-reveal py-24 ${isDark ? 'bg-[#07111E]' : 'bg-[#F4F7FF]'}`}>
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <SectionHeader isDark={isDark} label="work.history" title="Experience" accent="teal" />
        <div className="mt-12 space-y-8">
          {experience.map((job, i) => (
            <div key={i} className={`relative pl-6 border-l-2 ${isDark ? 'border-[#0AFFD2]/25' : 'border-[#0AFFD2]/40'}`}>
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#0AFFD2] shadow-[0_0_12px_rgba(10,255,210,0.6)]" />

              <div className={`p-6 rounded-2xl border card-glow ${
                isDark ? 'bg-[#0D1B2C] border-[#0AFFD2]/10' : 'bg-white border-[#7B6CF8]/10 shadow-sm'
              }`}>
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className={`font-display font-bold text-lg ${isDark ? 'text-white' : 'text-[#07111E]'}`}>{job.role}</h3>
                    <p className="text-[#0AFFD2] font-medium text-sm mt-0.5">{job.company}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-mono border ${
                      isDark ? 'border-[#0AFFD2]/20 text-[#0AFFD2] bg-[#0AFFD2]/5' : 'border-[#0AFFD2]/30 text-[#0B8C70] bg-[#0AFFD2]/5'
                    }`}>{job.duration}</span>
                    {job.current && (
                      <div className="flex items-center justify-end gap-1.5 mt-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0AFFD2] dot-pulse" />
                        <span className={`text-xs font-mono ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>{job.type}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2 mb-5">
                  {job.responsibilities.map((r, ri) => (
                    <li key={ri} className={`flex items-start gap-3 text-sm ${isDark ? 'text-[#8B9EC8]' : 'text-[#374868]'}`}>
                      <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0 bg-[#0AFFD2]" />
                      {r}
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {job.techStack.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Projects.jsx ─────────────────────────────────────────────────────────────
import { useState as useState2 } from 'react'
import { useScrollReveal as useReveal4 } from '../hooks'
import { projects } from '../data/portfolioData'

const PROJECT_ACCENT = {
  teal:   { badge: 'bg-[#0AFFD2]/10 text-[#0AFFD2] border-[#0AFFD2]/20', dot: 'bg-[#0AFFD2]', icon: '🤖' },
  violet: { badge: 'bg-[#7B6CF8]/10 text-[#7B6CF8] border-[#7B6CF8]/20', dot: 'bg-[#7B6CF8]', icon: '🔧' },
}

export function Projects({ isDark }) {
  const ref = useReveal4()
  const [expanded, setExpanded] = useState2(null)

  return (
    <section id="projects" ref={ref} className={`section-reveal py-24 ${isDark ? 'bg-[#0D1B2C]' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader isDark={isDark} label="my.work" title="Projects" accent="violet" />
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {projects.map((p) => {
            const ac = PROJECT_ACCENT[p.color] || PROJECT_ACCENT.teal
            const isOpen = expanded === p.id
            return (
              <div
                key={p.id}
                className={`relative p-6 rounded-2xl border card-glow cursor-pointer transition-all duration-300 ${
                  isDark ? 'bg-[#111F30] border-[#0AFFD2]/10 hover:border-[#0AFFD2]/25' : 'bg-[#F4F7FF] border-[#7B6CF8]/10 hover:border-[#7B6CF8]/25 shadow-sm'
                }`}
                onClick={() => setExpanded(isOpen ? null : p.id)}
              >
                {/* Top bar */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${isDark ? 'bg-[#162640]' : 'bg-white'}`}>
                      {ac.icon}
                    </div>
                    <div>
                      <h3 className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-[#07111E]'}`}>{p.title}</h3>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono border mt-1 ${ac.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${ac.dot}`} />{p.status}
                      </span>
                    </div>
                  </div>
                  <span className={`text-lg transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>⌄</span>
                </div>

                <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-[#8B9EC8]' : 'text-[#374868]'}`}>{p.description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.techStack.map(t => <span key={t} className="tag">{t}</span>)}
                </div>

                {/* Expanded detail */}
                {isOpen && (
                  <div className={`mt-4 pt-4 border-t ${isDark ? 'border-white/5' : 'border-[#0D1B2C]/5'}`}>
                    <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-[#7A8FAF]' : 'text-[#5A6E8A]'}`}>{p.longDesc}</p>
                    <ul className="space-y-1.5">
                      {p.features.map(f => (
                        <li key={f} className={`flex items-center gap-2 text-sm ${isDark ? 'text-[#8B9EC8]' : 'text-[#374868]'}`}>
                          <span className="text-[#0AFFD2] text-xs">✓</span> {f}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-3 mt-5">
                      <a href={p.github} target="_blank" rel="noreferrer"
                        className="px-4 py-2 rounded-lg text-sm font-medium border border-[#0AFFD2]/25 text-[#0AFFD2] hover:bg-[#0AFFD2]/10 transition-colors"
                        onClick={e => e.stopPropagation()}>
                        GitHub →
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Education.jsx ────────────────────────────────────────────────────────────
import { useScrollReveal as useReveal5 } from '../hooks'
import { education } from '../data/portfolioData'

export function Education({ isDark }) {
  const ref = useReveal5()
  return (
    <section id="education" ref={ref} className={`section-reveal py-24 ${isDark ? 'bg-[#07111E]' : 'bg-[#F4F7FF]'}`}>
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <SectionHeader isDark={isDark} label="academic.background" title="Education" accent="amber" />
        <div className="mt-12 space-y-6">
          {education.map((edu, i) => (
            <div key={i} className={`p-6 sm:p-8 rounded-2xl border card-glow ${
              isDark ? 'bg-[#0D1B2C] border-[#FF8C42]/12' : 'bg-white border-[#FF8C42]/15 shadow-sm'
            }`}>
              <div className="flex items-start gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${isDark ? 'bg-[#162640]' : 'bg-[#FFF4EC]'}`}>
                  {edu.icon}
                </div>
                <div className="flex-1">
                  <h3 className={`font-display font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-[#07111E]'}`}>{edu.degree}</h3>
                  <p className="text-[#FF8C42] font-medium text-sm">{edu.institution}</p>
                  <p className={`text-sm mt-0.5 ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>{edu.college}</p>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-mono border ${
                    isDark ? 'border-[#FF8C42]/20 text-[#FF8C42] bg-[#FF8C42]/5' : 'border-[#FF8C42]/25 text-[#B05A1C] bg-[#FF8C42]/5'
                  }`}>{edu.duration}</span>
                  <ul className={`mt-4 space-y-1.5`}>
                    {edu.highlights.map(h => (
                      <li key={h} className={`flex items-start gap-2 text-sm ${isDark ? 'text-[#8B9EC8]' : 'text-[#374868]'}`}>
                        <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0 bg-[#FF8C42]" />{h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Certifications.jsx ───────────────────────────────────────────────────────
import { useScrollReveal as useReveal6 } from '../hooks'
import { certifications } from '../data/portfolioData'

const CERT_ACCENT = {
  teal:   'border-[#0AFFD2]/15 text-[#0AFFD2]',
  violet: 'border-[#7B6CF8]/15 text-[#7B6CF8]',
  amber:  'border-[#FF8C42]/15 text-[#FF8C42]',
}

export function Certifications({ isDark }) {
  const ref = useReveal6()
  return (
    <section id="certifications" ref={ref} className={`section-reveal py-24 ${isDark ? 'bg-[#0D1B2C]' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader isDark={isDark} label="learning.credentials" title="Certifications" accent="teal" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-12">
          {certifications.map((cert, i) => {
            const ac = CERT_ACCENT[cert.color] || CERT_ACCENT.teal
            return (
              <div key={i} className={`p-5 rounded-2xl border card-glow ${
                isDark ? `bg-[#111F30] ${ac.split(' ')[0]}` : `bg-[#F4F7FF] ${ac.split(' ')[0]} shadow-sm`
              }`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">🏅</span>
                  <div>
                    <h4 className={`font-display font-semibold text-sm leading-snug mb-1.5 ${isDark ? 'text-white' : 'text-[#07111E]'}`}>{cert.title}</h4>
                    <p className={`text-xs font-mono ${ac.split(' ')[1]}`}>{cert.issuer}</p>
                    <p className={`text-xs mt-1 ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>{cert.year}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Contact.jsx ──────────────────────────────────────────────────────────────
import { useState as useState3 } from 'react'
import { useScrollReveal as useReveal7 } from '../hooks'
import { personal as p } from '../data/portfolioData'

export function Contact({ isDark }) {
  const ref = useReveal7()
  const [copied, setCopied] = useState3(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(p.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const CONTACT_ITEMS = [
    { icon: '✉️', label: 'Email', value: p.email, action: copyEmail, hint: copied ? '✓ Copied!' : 'Click to copy' },
    { icon: '📱', label: 'Phone', value: p.phone, href: `tel:${p.phone}`, hint: 'Call' },
    { icon: '📍', label: 'Location', value: p.location, hint: 'Ghaziabad, UP, India' },
  ]

  return (
    <section id="contact" ref={ref} className={`section-reveal py-24 ${isDark ? 'bg-[#07111E]' : 'bg-[#F4F7FF]'}`}>
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <SectionHeader isDark={isDark} label="get.in.touch" title="Contact" accent="teal" />

        <div className={`mt-12 p-8 sm:p-10 rounded-3xl border ${
          isDark ? 'bg-[#0D1B2C] border-[#0AFFD2]/10' : 'bg-white border-[#7B6CF8]/10 shadow-sm'
        }`}>
          <p className={`text-center text-lg mb-8 ${isDark ? 'text-[#8B9EC8]' : 'text-[#374868]'}`}>
            Open to backend roles, AI projects, and collaboration. Let's build something great.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {CONTACT_ITEMS.map(({ icon, label, value, action, href, hint }) => (
              <div
                key={label}
                onClick={action}
                className={`p-5 rounded-2xl border text-center cursor-pointer card-glow transition-all ${
                  isDark ? 'bg-[#111F30] border-[#0AFFD2]/10 hover:border-[#0AFFD2]/25' : 'bg-[#F4F7FF] border-[#7B6CF8]/10 hover:border-[#7B6CF8]/25'
                }`}
              >
                <div className="text-2xl mb-2">{icon}</div>
                <p className={`text-xs font-mono mb-1 ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>{label}</p>
                <p className={`text-sm font-medium break-all ${isDark ? 'text-[#C8D8F0]' : 'text-[#0D1B2C]'}`}>{value}</p>
                <p className={`text-xs mt-1 ${isDark ? 'text-[#0AFFD2]' : 'text-[#7B6CF8]'}`}>{hint}</p>
              </div>
            ))}
          </div>

          {/* Social row */}
          <div className="flex items-center justify-center gap-4">
            <a href={p.github} target="_blank" rel="noreferrer"
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm border transition-all hover:-translate-y-0.5 card-glow ${
                isDark ? 'bg-[#111F30] border-[#0AFFD2]/10 text-[#8B9EC8] hover:text-white hover:border-[#0AFFD2]/30' : 'bg-white border-[#7B6CF8]/10 text-[#374868] hover:border-[#7B6CF8]/30 shadow-sm'
              }`}>
              🐙 GitHub
            </a>
            <a href={p.linkedin} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm bg-[#0A66C2] text-white hover:bg-[#0856A0] transition-all hover:-translate-y-0.5">
              💼 LinkedIn
            </a>
            <a href={p.resumeUrl} download
              className="flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm bg-[#0AFFD2] text-[#07111E] hover:bg-[#00E8BC] transition-all hover:shadow-[0_0_20px_rgba(10,255,210,0.4)] hover:-translate-y-0.5">
              📄 Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer.jsx ───────────────────────────────────────────────────────────────
export function Footer({ isDark }) {
  return (
    <footer className={`py-8 border-t ${isDark ? 'bg-[#07111E] border-[#0AFFD2]/8' : 'bg-[#F4F7FF] border-[#7B6CF8]/8'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className={`font-display font-bold ${isDark ? 'text-white' : 'text-[#07111E]'}`}>ASD</span>
          <span className="text-[#0AFFD2]">.</span>
          <span className={`font-mono text-xs ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>Animesh S. Dhingan</span>
        </div>
        <p className={`font-mono text-xs ${isDark ? 'text-[#4A5E7A]' : 'text-[#94A3B8]'}`}>
          Built with React + Tailwind CSS · {new Date().getFullYear()}
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all hover:-translate-y-0.5 text-sm ${
            isDark ? 'border-[#0AFFD2]/15 text-[#0AFFD2] hover:bg-[#0AFFD2]/10' : 'border-[#7B6CF8]/20 text-[#7B6CF8] hover:bg-[#7B6CF8]/8'
          }`}
          title="Back to top"
        >
          ↑
        </button>
      </div>
    </footer>
  )
}

// ─── Shared: SectionHeader ────────────────────────────────────────────────────
const ACCENT_TEXT = { teal: 'text-[#0AFFD2]', violet: 'text-[#7B6CF8]', amber: 'text-[#FF8C42]' }

function SectionHeader({ isDark, label, title, accent }) {
  return (
    <div className="mb-2">
      <p className={`font-mono text-xs mb-3 ${ACCENT_TEXT[accent] || ACCENT_TEXT.teal}`}>// {label}</p>
      <h2 className={`font-display font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#07111E]'}`}
        style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
        {title}
        <span className={`${ACCENT_TEXT[accent] || ACCENT_TEXT.teal}`}>.</span>
      </h2>
    </div>
  )
}
