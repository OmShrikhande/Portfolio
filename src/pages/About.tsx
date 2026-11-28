import { motion } from 'framer-motion'
import {
  Award,
  Calendar,
  Code,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Download,
  ShieldCheck,
  Activity,
  Radio,
  Building2,
  ExternalLink,
  Cpu,
  Layers,
  Terminal,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import GitHubActivityShowcase from '@components/GitHubActivityShowcase'
import GlassCard from '@components/GlassCard'
import { usePageSEO } from '@hooks/usePageSEO'

export default function About() {
  usePageSEO({
    title: 'About Om Shrikhande | Best Full-Stack & Mobile Developer in Nagpur, Maharashtra',
    description:
      'Learn about Om Shrikhande, top software engineer in Nagpur, Vidarbha (Maharashtra), India. Expertise in React, React Native, Flutter, MERN stack, Linux architectures, and custom software.',
    canonicalUrl: 'https://omshrikhande.work.gd/about',
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  // ━━━━━━━━━━━ 4 CONCISE, SPECIFIC CORE CAPABILITIES (From CV & GitHub) ━━━━━━━━━━━
  const domainCards = [
    {
      title: 'Real-Time Streaming & WebRTC',
      icon: Radio,
      desc: 'Orchestrated ProxStream live video platform & automated LiveKit media server VPS clusters on Docker with sub-second latency.',
      tech: ['LiveKit', 'WebRTC', 'Docker', 'Linux VPS'],
    },
    {
      title: 'Biometrics & Computer Vision',
      icon: ShieldCheck,
      desc: 'Architected Kalasnikavo (Dual Facial Landmark & Fingerprint Verification) and whole-db facial matching with OpenCV and deep embeddings.',
      tech: ['Python', 'OpenCV', 'TensorFlow', 'Flask'],
    },
    {
      title: 'Algorithmic Trading & FinTech',
      icon: Activity,
      desc: 'Engineered zdron (Zero Drawdown Bot), headless-MT5 MetaTrader 5 execution engine, and real-time Forex pair correlation with Telegram alerts.',
      tech: ['Python', 'MQL5', 'MetaTrader 5', 'Telegram API'],
    },
    {
      title: 'Full-Stack & Systems Engineering',
      icon: Code,
      desc: 'Built Capita Prime Diagnostic HMS, Gym facility suite, and 52+ open-source GitHub repositories using modern React 19, Node.js, and SQL.',
      tech: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL'],
    },
  ]

  const timeline = [
    {
      year: '2022',
      title: 'Full-Stack Foundations & Educational Platforms',
      description:
        'Built Elearning-website-php (full course management, video lectures, and student testing evaluation portal) along with modular PHP, MySQL, and JavaScript microservices.',
      repo: 'Elearning-website-php',
      link: 'https://github.com/OmShrikhande/Elearning-website-php',
    },
    {
      year: '2023',
      title: 'Local Wireless Networking & Transit Telemetry',
      description:
        'Engineered eva-droping (zero-cloud encrypted local Wi-Fi file transfer between PC & mobile) and Viscous (real-time school bus GPS tracking with React Native and Flutter).',
      repo: 'eva-droping',
      link: 'https://github.com/OmShrikhande/eva-droping',
    },
    {
      year: '2024',
      title: 'Biometrics, Computer Vision & Enterprise Platforms',
      description:
        'Developed Kalasnikavo (Dual Biometric Facial & Fingerprint Recognition platform with OpenCV), whole-db-facial-recognition, Capita Prime Diagnostic Management System, and the Gym Management System.',
      repo: 'kalasnikavo',
      link: 'https://github.com/OmShrikhande/kalasnikavo',
    },
    {
      year: '2025',
      title: 'Algorithmic Trading Bots & WebRTC Streaming',
      description:
        'Architected zdron (Zero Drawdown Bot), headless-MT5, frx-corelation Forex bots, and LiveKit VPS Deployment for low-latency live streaming (ProxStream).',
      repo: 'zdron & headless-MT5',
      link: 'https://github.com/OmShrikhande/zdron',
    },
    {
      year: '2026',
      title: 'Ecosystem Architect & Open-Source Footprint',
      description:
        'Leading production deployments for ProxStream Live Streaming platform, maintaining 52+ open-source GitHub repositories, and creating AI utility agents (Rizzer, Brit, NullTor).',
      repo: 'ProxStream',
      link: 'https://github.com/OmShrikhande/livekit--Vps-Deployment',
    },
  ]

  const contributionMonths = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  const snakeSvgUrl =
    'https://raw.githubusercontent.com/OmShrikhande/OmShrikhande/output/github-snake-dark.svg'

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="pt-4 pb-12 space-y-20"
        >
          {/* ━━━━━━━━━━━ 1. INDEPENDENT HERO PROFILE & INTRO (Balanced 2-Column, Zero Gap) ━━━━━━━━━━━ */}
          <section id="about-overview" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Profile Card */}
            <div className="lg:col-span-5 flex">
              <GlassCard variant="elevated" className="p-6 sm:p-7 flex flex-col justify-between items-center text-center w-full">
                {/* Executive Studio Portrait Presentation - Direct Free-Standing Cutout */}
                <div className="relative w-full h-72 sm:h-80 flex items-end justify-center mb-4">
                  <img
                    src="/images/om-transparent.png"
                    alt="Om Shrikhande - Software Engineer & Architect"
                    className="h-full w-auto max-h-76 object-contain z-10 drop-shadow-[0_15px_30px_rgba(0,0,0,0.55)] hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />

                  <div className="absolute bottom-1 left-2 px-2.5 py-1 rounded-md bg-[var(--color-surface)]/90 border border-[var(--color-surface-border)] text-[10px] font-mono text-emerald-600 dark:text-emerald-400 backdrop-blur-md flex items-center gap-1.5 z-20 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Verified Architect</span>
                  </div>
                </div>

                <div className="w-full">
                  <h1 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary)] tracking-tight">
                    Om Shrikhande
                  </h1>
                  <p className="text-xs sm:text-sm text-[var(--color-accent)] font-mono font-bold mt-1 mb-4">
                    Lead Full-Stack, React Native &amp; Mobile Engineer · Nagpur, Maharashtra
                  </p>

                  {/* Profile Details List */}
                  <div className="w-full space-y-2.5 pt-4 border-t border-[var(--color-surface-border)] text-xs text-[var(--color-text-secondary)] text-left font-medium">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">Available for Work</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)] flex-shrink-0" />
                      <span className="text-[var(--color-text-primary)]">Nagpur, Maharashtra, India</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-[var(--color-accent)] flex-shrink-0" />
                      <span className="text-[var(--color-text-primary)]">B.Tech in Computer Science & Engineering</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)] flex-shrink-0" />
                      <span className="text-[var(--color-text-primary)]">4+ Years Production Experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Code className="w-3.5 h-3.5 text-[var(--color-accent)] flex-shrink-0" />
                      <span className="text-[var(--color-text-primary)]">52+ Open-Source Repositories</span>
                    </div>
                  </div>

                  {/* Social Channels Strip */}
                  <div className="w-full flex items-center justify-center gap-2 pt-5 mt-4 border-t border-[var(--color-surface-border)]">
                    <a
                      href="https://github.com/OmShrikhande"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                      aria-label="GitHub Profile"
                    >
                      <Github size={16} />
                    </a>
                    <a
                      href="https://linkedin.com/in/om-shrikhande-37108926a"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin size={16} />
                    </a>
                    <a
                      href="mailto:omshrikhande@gmail.com"
                      className="p-2.5 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                      aria-label="Send Email"
                    >
                      <Mail size={16} />
                    </a>
                  </div>

                  {/* Resume Download CTA */}
                  {/* <a
                    href="/CV curicullum vite.pdf"
                    download
                    className="w-full mt-4 py-2.5 px-4 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_var(--color-accent-glow)]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Curriculum Vitae</span>
                  </a> */}
                </div>
              </GlassCard>
            </div>

            {/* Right Column: Executive Narrative & Highlights */}
            <div className="lg:col-span-7 flex">
              <GlassCard
                variant="elevated"
                cornerHover={false}
                className="p-6 sm:p-8 flex flex-col justify-between w-full space-y-5 overflow-hidden"
              >
                <div>
                  <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
                    ENGINEER PROFILE & BACKGROUND
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black text-[var(--color-text-primary)] tracking-tight leading-tight">
                    Engineering with precision,{' '}
                    <span className="gradient-text-accent">driven by impact.</span>
                  </h2>
                  <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed mt-3">
                    I am a software engineer focused on building robust, high-performance systems. My work spans
                    from low-latency WebRTC streaming infrastructure and automated trading algorithms to dual-modal
                    biometric recognition and large-scale hospital & facility management platforms.
                  </p>
                  <p className="text-[var(--color-text-muted)] text-[11px] sm:text-xs leading-relaxed mt-2">
                    Across <strong>52+ open-source repositories</strong> on GitHub, I build clean, observable, and
                    fault-tolerant architectures that balance intuitive user interfaces with deep backend concurrency,
                    speed, and automated cloud deployments.
                  </p>
                </div>

                {/* Contribution Snake Matrix Console (Fills the card void space seamlessly with months!) */}
                <div className="rounded-xl overflow-hidden bg-[#090d13]/90 border border-slate-800/80 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] my-1">
                  {/* Terminal Header */}
                  <div className="flex items-center justify-between px-3 sm:px-4 py-2 border-b border-slate-800/80 bg-slate-900/60">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                      </div>
                      <span className="text-[11px] font-mono text-[var(--color-text-secondary)] ml-1 flex items-center gap-1.5">
                        <Terminal size={12} className="text-[var(--color-accent)]" />
                        <span>omshrikhande / contributions-snake.svg</span>
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <Sparkles size={10} />
                      <span>Live Vector Replay</span>
                    </span>
                  </div>

                  {/* 12-Month Calendar Timeline */}
                  <div className="grid grid-cols-12 text-center text-[9px] sm:text-[10px] font-mono text-[var(--color-text-muted)] px-2 sm:px-4 pt-2 pb-0.5 select-none tracking-wider border-b border-slate-800/40">
                    {contributionMonths.map((m) => (
                      <span key={m} className="hover:text-[var(--color-accent)] transition-colors font-medium">
                        {m}
                      </span>
                    ))}
                  </div>

                  {/* Snake Animation Graphic Container */}
                  <div className="relative px-2 sm:px-4 py-1.5 flex items-center justify-center min-h-[110px] sm:min-h-[135px]">
                    <img
                      src={snakeSvgUrl}
                      alt="Om Shrikhande GitHub Contribution Snake Animation"
                      className="w-full h-auto max-h-[130px] sm:max-h-[150px] object-contain filter contrast-110"
                      loading="lazy"
                    />
                  </div>

                  {/* Terminal Status Footer */}
                  <div className="flex items-center justify-between px-3 sm:px-4 py-1.5 border-t border-slate-800/60 bg-slate-900/30 text-[10px] font-mono text-[var(--color-text-muted)]">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Continuous Deployment Engine</span>
                    </span>
                    <span className="hidden sm:inline text-slate-400">52+ Repositories Maintained</span>
                  </div>
                </div>

                {/* Key Highlights Metric Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[var(--color-surface-border)]">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-center">
                    <span className="text-lg sm:text-xl font-mono font-black text-[var(--color-accent)] block">52+</span>
                    <span className="text-[10px] font-mono text-[var(--color-text-secondary)] uppercase">Repositories</span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-center">
                    <span className="text-lg sm:text-xl font-mono font-black text-[var(--color-text-primary)] block">4+</span>
                    <span className="text-[10px] font-mono text-[var(--color-text-secondary)] uppercase">Years Coding</span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-center">
                    <span className="text-lg sm:text-xl font-mono font-black text-emerald-500 block">0.0%</span>
                    <span className="text-[10px] font-mono text-[var(--color-text-secondary)] uppercase">Drawdown Bot</span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-center">
                    <span className="text-lg sm:text-xl font-mono font-black text-sky-500 block">24/7</span>
                    <span className="text-[10px] font-mono text-[var(--color-text-secondary)] uppercase">WebRTC SFU</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </section>

          {/* ━━━━━━━━━━━ 2. INDEPENDENT FULL-WIDTH TECHNICAL CAPABILITIES (4 Crisp, Specific Cards) ━━━━━━━━━━━ */}
          <section id="about-domains" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-1">
                  CORE SPECIALIZATIONS
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary)] tracking-tight">
                  Technical Capabilities & Systems
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-md">
                Production-grade systems researched, architected, and maintained on GitHub.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {domainCards.map((domain, idx) => {
                const Icon = domain.icon
                const contributionMonths = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  const snakeSvgUrl =
    'https://raw.githubusercontent.com/OmShrikhande/OmShrikhande/output/github-snake-dark.svg'

  return (
                  <GlassCard
                    key={idx}
                    variant="elevated"
                    interactive
                    glow="accent"
                    className="p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-subtle)] border border-[var(--color-accent-border)] flex items-center justify-center text-[var(--color-accent)] mb-4 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4
                        className="text-base font-bold mb-2 transition-colors"
                        style={{ color: 'var(--color-text-primary)' }}
                      >
                        {domain.title}
                      </h4>
                      <p
                        className="text-xs leading-relaxed mb-4"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        {domain.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-surface-border)]">
                      {domain.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--color-code-bg)] text-[var(--color-text-primary)] border border-[var(--color-surface-border)] font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                )
              })}
            </div>
          </section>

          {/* ━━━━━━━━━━━ 3. INDEPENDENT GITHUB OPEN-SOURCE ACTIVITY & METRICS ━━━━━━━━━━━ */}
          <section id="about-github-activity" className="space-y-6">
            <GitHubActivityShowcase />
          </section>

          {/* ━━━━━━━━━━━ 4. INDEPENDENT FULL-WIDTH CENTERED TIMELINE ━━━━━━━━━━━ */}
          <section id="about-journey" className="space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
                EVOLUTION & MILESTONES
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-[var(--color-text-primary)] tracking-tight">
                Engineering Journey
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mt-2">
                Key milestones from foundational algorithms to distributed production systems.
              </p>
            </div>

            <div className="relative max-w-5xl mx-auto py-6">
              {/* Vertical Progress Line: Centered horizontally on desktop, left on mobile */}
              <div
                className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent)]/60 to-[var(--color-accent)]/15 pointer-events-none"
                style={{ boxShadow: '0 0 10px var(--color-accent-glow)' }}
              />

              <div className="space-y-10 sm:space-y-12">
                {timeline.map((item, idx) => {
                  // 1st card (idx 0) comes from RIGHT, 2nd card (idx 1) comes from LEFT, alternating
                  const isRight = idx % 2 === 0

                  const contributionMonths = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  const snakeSvgUrl =
    'https://raw.githubusercontent.com/OmShrikhande/OmShrikhande/output/github-snake-dark.svg'

  return (
                    <div
                      key={idx}
                      className={`relative flex items-center ${isRight ? 'md:justify-end' : 'md:justify-start'
                        }`}
                    >
                      {/* Timeline Center Node Marker */}
                      <div
                        className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-accent)] z-20 flex items-center justify-center transition-transform hover:scale-125 shadow-md"
                        style={{ boxShadow: '0 0 10px var(--color-accent-glow)' }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                      </div>

                      {/* Alternating Animated Card Container (Smooth in on scroll down, smooth out on scroll up) */}
                      <motion.div
                        initial={{ opacity: 0, x: isRight ? 85 : -85 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{
                          duration: 0.7,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="w-[calc(100%-2.75rem)] ml-11 md:ml-0 md:w-[calc(50%-2rem)]"
                      >
                        <GlassCard
                          variant="elevated"
                          interactive
                          glow="accent"
                          className="p-5 sm:p-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <span className="px-2.5 py-0.5 rounded-md bg-[var(--color-accent-subtle)] border border-[var(--color-accent-border)] text-[var(--color-accent)] font-mono text-xs font-bold">
                              {item.year}
                            </span>
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors group"
                            >
                              <span>{item.repo}</span>
                              <ExternalLink size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>
                          </div>
                          <h4
                            className="text-base sm:text-lg font-bold mb-1.5 transition-colors"
                            style={{ color: 'var(--color-text-primary)' }}
                          >
                            {item.title}
                          </h4>
                          <p
                            className="text-xs sm:text-sm leading-relaxed"
                            style={{ color: 'var(--color-text-secondary)' }}
                          >
                            {item.description}
                          </p>
                        </GlassCard>
                      </motion.div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* ━━━━━━━━━━━ 5. INDEPENDENT FULL-WIDTH CTA BANNER ━━━━━━━━━━━ */}
          <section className="pt-4">
            <GlassCard
              variant="elevated"
              glow="accent"
              className="p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 max-w-4xl mx-auto"
            >
              <h3 className="text-2xl sm:text-4xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
                Ready to collaborate on something impactful?
              </h3>
              <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm max-w-xl leading-relaxed">
                Whether you need an engineer for architectural consulting, low-latency bots, WebRTC
                media streaming, or scalable full-stack development, let's talk.
              </p>
              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  to="/contact"
                  className="px-6 py-2.5 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-white font-semibold text-xs sm:text-sm transition-all shadow-[0_0_20px_var(--color-accent-glow)] flex items-center gap-2"
                >
                  <span>Initiate Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/projects"
                  className="px-5 py-2.5 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] border border-[var(--color-surface-border)] text-[var(--color-text-primary)] font-semibold text-xs sm:text-sm transition-colors"
                >
                  Browse Repositories
                </Link>
              </div>
            </GlassCard>
          </section>
        </motion.div>
      </div>
    </div>
  )
}
