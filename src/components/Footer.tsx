import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-[var(--color-surface-border)] bg-[var(--color-bg)] pt-14 pb-8 z-20 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[var(--color-surface-border)]">
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[var(--color-surface-border)] shadow-sm">
                <img
                  src="/images/om-portrait.jpg"
                  alt="Om Shrikhande"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="font-bold text-[var(--color-text-primary)] tracking-tight">Om Shrikhande</span>
            </Link>
            <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed max-w-sm">
              Full-Stack Software Engineer & System Architect. Engineering resilient digital
              platforms, multi-modal biometrics, algorithmic trading bots, and low-latency WebRTC
              pipelines.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--color-text-secondary)]">
              <li>
                <Link to="/" className="hover:text-[var(--color-text-primary)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[var(--color-text-primary)] transition-colors">
                  About & Background
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[var(--color-text-primary)] transition-colors">
                  Engineered Projects (14+)
                </Link>
              </li>
              <li>
                <Link to="/terminal" className="hover:text-[var(--color-text-primary)] transition-colors">
                  Interactive Terminal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--color-text-primary)] transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Social & Status */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] font-semibold">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/OmShrikhande"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com/in/om-shrikhande-37108926a"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:omshrikhande@gmail.com"
                className="p-2 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for engineering opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--color-text-muted)]">
          <p>© 2026 Om Shrikhande · Built with React 19 & TypeScript · Nagpur, India</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  )
}
