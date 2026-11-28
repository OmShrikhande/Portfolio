import { motion } from 'framer-motion'
import {
  ChevronDown,
  ExternalLink,
  Github,
  Download,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Code2,
  Terminal,
  Activity,
  Layers,
  Sparkles,
  Radio,
  ShoppingBag,
  Building2,
  CheckCircle2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroExecutiveShowcase from '@components/HeroExecutiveShowcase'
import HumanizedTyping from '@components/HumanizedTyping'
import TechSphere from '@components/TechSphere'
import GlassCard from '@components/GlassCard'
import { useSeason } from '@context/SeasonContext'
import { usePageSEO } from '@hooks/usePageSEO'

export default function Home() {
  const { theme } = useSeason()

  usePageSEO({
    title: 'Om Shrikhande | Full-Stack Software Engineer & System Architect',
    description:
      'Official portfolio of Om Shrikhande — Full-Stack Software Engineer & System Architect. Building high-throughput WebRTC streaming, algorithmic MT5 trading bots, biometric security (OpenCV), and 52+ open-source GitHub repositories.',
    canonicalUrl: 'https://omshrikhande.work.gd/',
  })

  const featuredProjects = [
    {
      id: 1,
      title: 'Kalasnikavo',
      tagline: 'Multi-Modal Biometrics',
      category: 'AI & Security',
      description:
        'Dual Biometric Recognition Platform combining facial landmark extraction and fingerprint analysis for high-assurance enterprise security.',
      image:
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=75&auto=format&fit=crop',
      tech: ['Python', 'Flask', 'React', 'OpenCV', 'TensorFlow'],
      github: 'https://github.com/OmShrikhande/kalasnikavo',
      live: 'https://github.com/OmShrikhande/kalasnikavo',
      badgeColor: 'border-blue-500/40 text-blue-300 bg-blue-950/60',
    },
    {
      id: 2,
      title: 'ProxStream',
      tagline: '24/7 Live Streaming & LiveKit SFU',
      category: 'Media & Streaming',
      description:
        'High-throughput live video streaming ecosystem, interactive creator battles, mobile streaming app, and automated LiveKit WebRTC media server VPS orchestration.',
      image: '/images/proxstream-app.jpg',
      tech: ['LiveKit', 'WebRTC', 'React', 'Node.js', 'Docker', 'Linux'],
      github: 'https://github.com/OmShrikhande/livekit--Vps-Deployment',
      live: 'https://github.com/OmShrikhande/livekit--Vps-Deployment',
      badgeColor: 'border-purple-500/40 text-purple-300 bg-purple-950/60',
    },
    {
      id: 3,
      title: 'Zdron & Headless MT5',
      tagline: 'Algorithmic Trading Bots',
      category: 'FinTech',
      description:
        'Zero Drawdown algorithmic trading bot, headless MetaTrader 5 execution engine, and Forex currency pair correlation analysis with Telegram alerts.',
      image:
        'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=75&auto=format&fit=crop',
      tech: ['Python', 'MQL5', 'MetaTrader 5', 'Telegram API'],
      github: 'https://github.com/OmShrikhande/zdron',
      live: 'https://github.com/OmShrikhande/headless-MT5',
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/60',
    },
    {
      id: 4,
      title: 'Capita Prime Diagnostic System',
      tagline: 'Diagnostic Lab Management & HMS',
      category: 'Healthcare & Clinical',
      description:
        'Comprehensive healthcare diagnostic management platform handling patient electronic health records (EHR), clinical pathology lab tests, automated report generation, and billing.',
      image:
        'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=75&auto=format&fit=crop',
      tech: ['React', 'Node.js', 'Express', 'SQL', 'REST API'],
      github: 'https://github.com/OmShrikhande',
      live: 'https://github.com/OmShrikhande',
      badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/60',
    },
    {
      id: 5,
      title: 'Gym Management System',
      tagline: 'Fitness Facility & Memberships',
      category: 'Enterprise Management',
      description:
        'Full-scale fitness center management suite automating member subscription lifecycles, automated invoice generation, trainer scheduling, and check-in logs.',
      image:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=75&auto=format&fit=crop',
      tech: ['JavaScript', 'Node.js', 'Express', 'SQL', 'Tailwind'],
      github: 'https://github.com/OmShrikhande/gym-management-system',
      live: 'https://github.com/OmShrikhande/gym-management-system',
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/60',
    },
    {
      id: 6,
      title: 'Eva Dropping',
      tagline: 'Encrypted P2P Transfer',
      category: 'Networking',
      description:
        'Lightweight zero-cloud local wireless file transfer system between laptop and mobile devices over the same Wi-Fi network.',
      image:
        'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=75&auto=format&fit=crop',
      tech: ['Node.js', 'Express', 'HTML5', 'WebSockets'],
      github: 'https://github.com/OmShrikhande/eva-droping',
      live: 'https://github.com/OmShrikhande/eva-droping',
      badgeColor: 'border-teal-500/40 text-teal-300 bg-teal-950/60',
    },
  ]

  const keyStats = [
    { label: 'Public Repositories', value: '52+' },
    { label: 'Years Experience', value: '4+' },
    { label: 'Biometrics & Security', value: 'Production' },
    { label: 'Base Location', value: 'Nagpur, IN' },
  ]

  return (
    <div className="min-h-screen pt-20 pb-16 relative overflow-hidden">
      {/* ━━━━━━━━━━━ 1. HERO SECTION ━━━━━━━━━━━ */}
      <section className="container mx-auto px-4 sm:px-6 min-h-[calc(100vh-90px)] flex flex-col justify-center relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6 sm:py-10">
          {/* Left Column: Executive Liquid Glass Cockpit */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="liquid-glass p-6 sm:p-8 md:p-10 rounded-3xl relative z-10">
              {/* Status Indicator Pill in Liquid Glass */}
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold text-[var(--color-text-primary)]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent)]"></span>
                  </span>
                  <span className="tracking-wide">SYSTEM ARCHITECT</span>
                  <span className="opacity-40">/</span>
                  <span className="text-[var(--color-accent)] font-bold">OPEN FOR WORK</span>
                </span>
              </div>

              {/* Authoritative Title & Humanized Typing */}
              <div className="mb-6">
                <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
                  FULL-STACK, MOBILE &amp; SYSTEMS ARCHITECT · NAGPUR, INDIA
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-[var(--color-text-primary)] leading-[1.05] mb-3">
                  Om Shrikhande
                  <span className="sr-only"> — Best Full-Stack, React Native, Flutter &amp; Custom Software Developer in Nagpur, Maharashtra</span>
                </h1>

                {/* Sleek Minimal Accent Bar */}
                <div className="h-1 w-24 bg-[var(--color-accent)] rounded-full mb-4 shadow-[0_0_15px_var(--color-accent-glow)]" />

                <div className="text-lg sm:text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] min-h-[56px] sm:min-h-[64px] leading-snug">
                  <HumanizedTyping
                    phrases={[
                      'Building low-latency algorithmic trading bots.',
                      'Engineering multi-modal biometric security.',
                      'Deploying real-time WebRTC streaming clusters.',
                      'Architecting concurrent Node.js & React 19 apps.',
                    ]}
                    className="gradient-text-accent font-sans"
                    typingSpeed={45}
                    pauseDuration={2400}
                  />
                </div>
              </div>

              {/* Value Proposition */}
              <p className="text-sm sm:text-base md:text-lg text-[var(--color-text-secondary)] max-w-2xl mb-8 leading-relaxed font-normal">
                Lead full-stack software engineer and mobile app developer in Nagpur, Maharashtra (Vidarbha) with{' '}
                <strong>52+ open-source repositories</strong> on GitHub. Specialized in React, React Native, Flutter (iOS &amp; Android),
                Next.js, MERN stack, Linux architectures, portfolio &amp; business website making, custom software development, and managing existing projects.
              </p>

              {/* CTAs & Liquid Glass Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <Link
                  to="/projects"
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-[var(--color-accent)] hover:opacity-90 transition-all duration-300 shadow-[0_0_25px_var(--color-accent-glow)] flex items-center gap-2 group"
                >
                  <span>Explore Production Systems</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="liquid-glass-btn px-6 py-3.5 rounded-xl font-semibold text-sm text-[var(--color-text-primary)] flex items-center gap-2"
                >
                  Get In Touch
                </Link>
              </div>

              {/* Metric Counters Shelf in Liquid Glass */}
              <div className="liquid-glass-pill p-3.5 sm:p-4.5 rounded-2xl grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2 xl:gap-4 border border-[var(--color-chrome-border)]/70">
                {keyStats.map((stat, idx) => {
                  const isLong = stat.value.length > 4
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col justify-center min-w-0 px-2 sm:px-2.5 ${
                        idx === 0
                          ? 'border-r border-[var(--color-chrome-border)]/60'
                          : idx === 1
                          ? 'sm:border-r border-[var(--color-chrome-border)]/60'
                          : idx === 2
                          ? 'border-r border-[var(--color-chrome-border)]/60'
                          : ''
                      }`}
                    >
                      <span
                        className={`font-black text-[var(--color-text-primary)] tracking-tight font-mono leading-tight whitespace-nowrap overflow-hidden text-ellipsis ${
                          isLong
                            ? 'text-sm sm:text-[15px] xl:text-lg'
                            : 'text-xl sm:text-2xl xl:text-3xl'
                        }`}
                        title={stat.value}
                      >
                        {stat.value}
                      </span>
                      <span
                        className="text-[10px] sm:text-[11px] xl:text-xs text-[var(--color-text-muted)] mt-0.5 font-medium leading-tight line-clamp-1"
                        title={stat.label}
                      >
                        {stat.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Executive Studio Showcase (Full Body Cutout & System Console Toggle) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative w-full"
          >
            <HeroExecutiveShowcase />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-6 mb-2">
          <button
            onClick={() =>
              window.scrollTo({ top: window.innerHeight * 0.88, behavior: 'smooth' })
            }
            className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors p-2 rounded-full hover:bg-[var(--color-surface)]"
            aria-label="Scroll to specialized systems"
          >
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* ━━━━━━━━━━━ 2. BENTO GRID SECTION: SPECIALIZED DOMAINS ━━━━━━━━━━━ */}
      <section className="container mx-auto px-4 sm:px-6 py-14 max-w-7xl">
        <div className="max-w-3xl mb-10">
          <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
            ENGINEERED DOMAINS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[var(--color-text-primary)] tracking-tight">
            Specialized Systems & Architectures
          </h2>
          <p className="text-[var(--color-text-secondary)] text-sm sm:text-base mt-2">
            A high-level architecture breakdown of the core problem domains I research and build for.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Bento Card 1: Biometrics */}
          <GlassCard
            variant="elevated"
            glow="blue"
            interactive
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold mb-2 transition-colors"
                style={{ color: 'var(--color-text-primary)' }}
              >
                Biometrics & Computer Vision
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Multi-modal facial landmark recognition and fingerprint authentication algorithms
                built with OpenCV, deep feature embeddings, and 1:N database querying.
              </p>
            </div>
            <div
              className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--color-surface-border)] text-xs font-mono font-semibold"
              style={{ color: 'var(--color-accent)' }}
            >
              <span>Kalasnikavo</span>
              <span>•</span>
              <span>Whole DB CV</span>
            </div>
          </GlassCard>

          {/* Bento Card 2: Trading Bots */}
          <GlassCard
            variant="elevated"
            glow="gold"
            interactive
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-4">
                <Activity className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold mb-2 transition-colors"
                style={{ color: 'var(--color-text-primary)' }}
              >
                Algorithmic Trading & FinTech
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Zero-drawdown execution bots, headless MetaTrader 5 execution engines, real-time
                currency correlation metrics, and automated Telegram signal distribution.
              </p>
            </div>
            <div
              className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--color-surface-border)] text-xs font-mono font-semibold"
              style={{ color: 'var(--color-accent)' }}
            >
              <span>zdron</span>
              <span>•</span>
              <span>headless-MT5</span>
              <span>•</span>
              <span>Bhav App</span>
            </div>
          </GlassCard>

          {/* Bento Card 3: Real-Time WebRTC Media */}
          <GlassCard
            variant="elevated"
            glow="blue"
            interactive
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 mb-4">
                <Radio className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold mb-2 transition-colors"
                style={{ color: 'var(--color-text-primary)' }}
              >
                Real-Time Streaming & WebRTC
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Ultra-low latency live media streaming infrastructure and automated VPS media server
                deployment clusters using LiveKit WebRTC, WebSockets, and Linux Docker nodes.
              </p>
            </div>
            <div
              className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--color-surface-border)] text-xs font-mono font-semibold"
              style={{ color: 'var(--color-accent)' }}
            >
              <span>ProxStream</span>
              <span>•</span>
              <span>LiveKit VPS</span>
            </div>
          </GlassCard>

          {/* Bento Card 4: Capita Prime Diagnostic Management System */}
          <GlassCard
            variant="elevated"
            glow="accent"
            interactive
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[var(--color-accent-subtle)] border border-[var(--color-accent-border)] flex items-center justify-center text-[var(--color-accent)] mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold mb-2 transition-colors"
                style={{ color: 'var(--color-text-primary)' }}
              >
                Diagnostic & Hospital Management
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Enterprise healthcare and diagnostic lab platform handling patient EHR, clinical pathology
                orders, automated medical reports, and comprehensive billing.
              </p>
            </div>
            <div
              className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--color-surface-border)] text-xs font-mono font-semibold"
              style={{ color: 'var(--color-accent)' }}
            >
              <span>Capita Prime</span>
              <span>•</span>
              <span>Diagnostic HMS</span>
            </div>
          </GlassCard>

          {/* Bento Card 5: Enterprise Gym Management System */}
          <GlassCard
            variant="elevated"
            glow="emerald"
            interactive
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-4">
                <Activity className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold mb-2 transition-colors"
                style={{ color: 'var(--color-text-primary)' }}
              >
                Gym & Fitness Facility Suite
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Full-scale health club and gym management system automating member subscription lifecycles,
                turnstile gate access logs, trainer schedules, and recurring invoices.
              </p>
            </div>
            <div
              className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--color-surface-border)] text-xs font-mono font-semibold"
              style={{ color: 'var(--color-accent)' }}
            >
              <span>Gym System</span>
              <span>•</span>
              <span>Member Lifecycle</span>
            </div>
          </GlassCard>

          {/* Bento Card 6: Local Networking & Open Source */}
          <GlassCard
            variant="elevated"
            glow="blue"
            interactive
            className="p-6 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] flex items-center justify-center text-[var(--color-text-primary)] mb-4">
                <Code2 className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold mb-2 transition-colors"
                style={{ color: 'var(--color-text-primary)' }}
              >
                52+ Repositories & Utilities
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Zero-cloud encrypted local Wi-Fi file transfer (eva-droping), Android accessibility
                automation (Auto Reel Scroller), encrypted LAN notepad (NullTor), and mobile transit.
              </p>
            </div>
            <div
              className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--color-surface-border)] text-xs font-mono font-semibold"
              style={{ color: 'var(--color-accent)' }}
            >
              <span>eva-droping</span>
              <span>•</span>
              <span>NullTor</span>
              <span>•</span>
              <span>Viscous</span>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* ━━━━━━━━━━━ 3. FEATURED PROJECTS SHOWCASE ━━━━━━━━━━━ */}
      <section className="container mx-auto px-4 sm:px-6 py-14 max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
              PRODUCTION CASE STUDIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[var(--color-text-primary)] tracking-tight">
              Featured Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] group transition-colors"
          >
            <span>View All 14+ Repositories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <GlassCard
              key={project.id}
              variant="elevated"
              interactive
              className="overflow-hidden flex flex-col justify-between group border border-[var(--color-surface-border)]"
            >
              <div>
                {/* Project Image Banner */}
                <div className="relative h-48 overflow-hidden bg-[var(--color-code-bg)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget
                      target.onerror = null
                      target.src = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=75&auto=format&fit=crop'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent opacity-85" />

                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md ${project.badgeColor}`}
                    >
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <Github size={15} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold group-hover:text-[var(--color-accent)] transition-colors"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-xs font-mono font-semibold mt-1 mb-3"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    {project.tagline}
                  </p>
                  <p
                    className="text-xs sm:text-sm line-clamp-3 leading-relaxed"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Technologies Tag Footer */}
              <div className="p-6 pt-0">
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--color-surface-border)]">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--color-code-bg)] text-[var(--color-text-primary)] border border-[var(--color-surface-border)] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ━━━━━━━━━━━ 4. TECH STACK & TOOLS ECOSYSTEM ━━━━━━━━━━━ */}
      <section id="home-tech-stack" className="container mx-auto px-4 sm:px-6 py-14 max-w-7xl">
        <TechSphere />
      </section>

      {/* ━━━━━━━━━━━ 5. OPEN TO WORK STRIP BANNER ━━━━━━━━━━━ */}
      <section className="container mx-auto px-4 sm:px-6 py-8 max-w-7xl">
        <GlassCard
          variant="elevated"
          glow="gold"
          className="p-8 sm:p-10 border border-amber-500/20 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-surface)] border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 mb-3 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for immediate impact
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
              Let's Build Something High-Impact Together
            </h2>
            <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm mt-2 leading-relaxed">
              Open for full-time engineering roles, freelance architectural consulting, and
              high-throughput system development. Based in Nagpur, India · Open to remote worldwide.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-white font-semibold text-xs sm:text-sm transition-all shadow-[0_0_20px_var(--color-accent-glow)] flex items-center gap-2"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {/* <a
              href="/CV curicullum vite.pdf"
              download
              className="px-5 py-3 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] border border-[var(--color-surface-border)] text-[var(--color-text-primary)] font-semibold text-xs sm:text-sm transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a> */}
          </div>
        </GlassCard>
      </section>
    </div>
  )
}
