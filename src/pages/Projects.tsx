import { useState, useMemo, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Github, ExternalLink, Search, Star, ArrowRight, ShieldCheck, Sparkles, Code2, Layers, Compass } from 'lucide-react'
import { Project } from '@types/index'
import GlassCard from '@components/GlassCard'
import ProjectCorridor3D from '@components/ProjectCorridor3D'
import { usePageSEO } from '@hooks/usePageSEO'

const projectsData: Project[] = [
  {
    id: '1',
    title: 'Kalasnikavo',
    description:
      'Dual Biometric Recognition Platform combining deep facial landmark recognition and fingerprint verification.',
    longDescription:
      'A cutting-edge multi-modal security architecture combining facial landmark geometry and fingerprint biometric analysis for high-assurance enterprise security. Built with Flask, React, and OpenCV.',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=75&auto=format&fit=crop',
    technologies: ['Python', 'Flask', 'React', 'OpenCV', 'TensorFlow'],
    category: 'ai',
    github: 'https://github.com/OmShrikhande/kalasnikavo',
    liveLink: 'https://github.com/OmShrikhande/kalasnikavo',
    featured: true,
    order: 1,
    date: 'OCT 2024',
  },
  {
    id: '2',
    title: 'ProxStream Live Streaming Platform',
    description:
      '24/7 live video streaming platform and automated LiveKit WebRTC media server VPS orchestration with creator rewards, live battles, and chat.',
    longDescription:
      'Production live streaming platform combining mobile client streaming, real-time creator battles, audience gifting, and automated LiveKit WebRTC media server VPS orchestration on Docker clusters.',
    image: '/images/proxstream-app.jpg',
    technologies: ['LiveKit', 'WebRTC', 'React', 'Node.js', 'Docker', 'Linux', 'MongoDB'],
    category: 'fullstack',
    github: 'https://github.com/OmShrikhande/livekit--Vps-Deployment',
    liveLink: 'https://github.com/OmShrikhande/livekit--Vps-Deployment',
    featured: true,
    order: 2,
    date: 'FEB 2026',
  },
  {
    id: '3',
    title: 'Zdron & Headless MT5 Trading Bots',
    description:
      'Zero Drawdown algorithmic trading bot, headless MetaTrader 5 engine, and Forex currency pair correlation analysis.',
    longDescription:
      'High-frequency algorithmic trading systems including zdron (Zero Drawdown Bot), headless-MT5 automated trade execution, and frx-corelation for real-time statistical currency strength and correlation modeling, integrated with Telegram alert webhooks.',
    image:
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=75&auto=format&fit=crop',
    technologies: ['Python', 'MQL5', 'MetaTrader 5', 'Telegram API', 'WebSockets'],
    category: 'other',
    github: 'https://github.com/OmShrikhande/zdron',
    liveLink: 'https://github.com/OmShrikhande/headless-MT5',
    featured: true,
    order: 3,
    date: 'NOV 2025',
  },
  {
    id: '4',
    title: 'Capita Prime Diagnostic Management System',
    description:
      'Clinical diagnostic and hospital management system managing patient electronic health records (EHR), lab orders, and automated billing.',
    longDescription:
      'Comprehensive diagnostic laboratory and clinical management platform handling pathology test workflows, medical sample tracking, automated diagnostic report generation, and doctor billing integrations.',
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=75&auto=format&fit=crop',
    technologies: ['React', 'Node.js', 'Express', 'SQL', 'REST API', 'Tailwind CSS'],
    category: 'fullstack',
    github: 'https://github.com/OmShrikhande',
    liveLink: 'https://github.com/OmShrikhande',
    featured: true,
    order: 4,
    date: 'AUG 2024',
  },
  {
    id: '5',
    title: 'Gym Management System',
    description:
      'Enterprise fitness facility management system with recurring subscription billing, attendance check-ins, and trainer scheduling.',
    longDescription:
      'Full-scale fitness center and gym management system engineered to automate member subscription lifecycles, recurring invoice generation, biometric gate access check-in logs, and trainer appointment slots.',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=75&auto=format&fit=crop',
    technologies: ['JavaScript', 'Node.js', 'Express', 'SQL', 'Tailwind CSS'],
    category: 'fullstack',
    github: 'https://github.com/OmShrikhande/gym-management-system',
    liveLink: 'https://github.com/OmShrikhande/gym-management-system',
    featured: true,
    order: 5,
    date: 'MAY 2024',
  },
  {
    id: '6',
    title: 'Eva Dropping',
    description:
      'Local file transfer architecture enabling zero-cloud, encrypted wireless transfers between PC and mobile devices.',
    longDescription:
      'A lightweight, high-performance solution for wirelessly transferring files between your laptop and mobile devices over the same local network. Built entirely with Node.js, Express, and HTML5 WebSocket streams.',
    image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=75&auto=format&fit=crop',
    technologies: ['Node.js', 'Express', 'HTML5', 'WebSockets', 'File API'],
    category: 'fullstack',
    github: 'https://github.com/OmShrikhande/eva-droping',
    liveLink: 'https://github.com/OmShrikhande/eva-droping',
    featured: true,
    order: 6,
    date: 'DEC 2023',
  },
  {
    id: '7',
    title: 'E-Learning Application',
    description:
      'Interactive online education platform featuring course modules, video lectures, student testing, and grading.',
    longDescription:
      'Comprehensive educational management web portal supporting role-based access for students and instructors, interactive video course curriculum, real-time quizzes, grading metrics, and progress tracking.',
    image:
      'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=75&auto=format&fit=crop',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'Bootstrap'],
    category: 'web',
    github: 'https://github.com/OmShrikhande/Elearning-website-php',
    liveLink: 'https://github.com/OmShrikhande/Elearning-website-php',
    featured: false,
    order: 7,
    date: 'NOV 2022',
  },
  {
    id: '8',
    title: 'Viscous',
    description:
      'Real-time urban transit and school bus tracking system with live GPS telemetry, interactive map feeds, and arrival alerts.',
    longDescription:
      'Feature-rich transit tracking application built with React Native and Flutter. Provides real-time bus location tracking, instant arrival notifications, interactive route maps, and a low-cognitive-load parent interface.',
    image:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=75&auto=format&fit=crop',
    technologies: ['React Native', 'Expo', 'Flutter', 'Google Maps API', 'Firebase'],
    category: 'mobile',
    github: 'https://github.com/OmShrikhande/viscous',
    liveLink: 'https://github.com/OmShrikhande/viscous_frontend',
    featured: false,
    order: 8,
    date: 'SEP 2023',
  },
  {
    id: '9',
    title: 'Auto Reel Scroller',
    description:
      'Android accessibility automation utility providing configurable touchless scrolling and custom speed curves.',
    longDescription:
      'An Android application that provides automated hands-free scrolling functionality across multiple content applications using Android Accessibility Service with customizable gesture timing and speed curves.',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=75&auto=format&fit=crop',
    technologies: ['Kotlin', 'Android SDK', 'Accessibility Service'],
    category: 'mobile',
    github: 'https://github.com/OmShrikhande/Auto-reel-Scroller',
    liveLink: 'https://github.com/OmShrikhande/Auto-reel-Scroller',
    featured: false,
    order: 9,
    date: 'JUL 2023',
  },
  {
    id: '10',
    title: 'Bhav App',
    description:
      'Real-time bullion and commodity trading platform with live WebSocket ticks, spread analysis, and charts.',
    longDescription:
      'A comprehensive real-time bullion trading platform featuring live price feeds, historical market data analysis, spread calculation, and an ultra-low latency trading interface.',
    image:
      'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=800&q=75&auto=format&fit=crop',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'WebSocket'],
    category: 'fullstack',
    github: 'https://github.com/OmShrikhande/Bhav-App',
    liveLink: 'https://github.com/OmShrikhande/Bhav-App',
    featured: false,
    order: 10,
    date: 'APR 2023',
  },
  {
    id: '11',
    title: 'Rizzer & Brit AI Assistant Bots',
    description:
      'Conversational assistant and automated communication bots with NLP processing and messaging integration.',
    longDescription:
      'Suite of AI conversational tools and automation bots (Rizzer, Brit, whatsapp-messaging) facilitating smart suggestions, automated notifications, and seamless chat workflows.',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=75&auto=format&fit=crop',
    technologies: ['Python', 'JavaScript', 'Node.js', 'NLP', 'Automation API'],
    category: 'ai',
    github: 'https://github.com/OmShrikhande',
    liveLink: 'https://github.com/OmShrikhande',
    featured: false,
    order: 11,
    date: 'JAN 2023',
  },
  {
    id: '12',
    title: 'NullTor',
    description:
      'Encrypted LAN peer-to-peer shared notepad with zero-knowledge browser-side encryption.',
    longDescription:
      'A secure shared notepad for multiple PCs on the same Wi-Fi / LAN. Text is encrypted in the browser before transmission, ensuring zero-knowledge relay by the lightweight host server.',
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=75&auto=format&fit=crop',
    technologies: ['JavaScript', 'Web Cryptography API', 'Node.js', 'WebSockets'],
    category: 'fullstack',
    github: 'https://github.com/OmShrikhande/nulltor',
    liveLink: 'https://github.com/OmShrikhande/nulltor',
    featured: false,
    order: 12,
    date: 'MAR 2023',
  },
  {
    id: '13',
    title: 'Whole DB Facial Recognition',
    description:
      'High-speed biometric identification system querying live webcam captures against massive profile databases.',
    longDescription:
      'A robust computer vision platform built with Flask and OpenCV, enabling real-time face detection, embedding generation, and high-confidence 1:N verification.',
    image:
      'https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=800&q=75&auto=format&fit=crop',
    technologies: ['Python', 'Flask', 'JavaScript', 'OpenCV'],
    category: 'ai',
    github: 'https://github.com/OmShrikhande/whole-db-facial-recogniton',
    liveLink: 'https://github.com/OmShrikhande/whole-db-facial-recogniton',
    featured: false,
    order: 13,
    date: 'FEB 2024',
  },
  {
    id: '14',
    title: 'Lamborghini Clone Experience',
    description:
      'High-fidelity interactive visual reproduction demonstrating complex layout animations and 60fps micro-interactions.',
    longDescription:
      'A visual engineering showcase focusing on fluid GPU animations, asset lazy-loading, and responsive high-end aesthetic execution.',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=75&auto=format&fit=crop',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'GSAP'],
    category: 'web',
    github: 'https://github.com/OmShrikhande/LamborginiClone',
    liveLink: 'https://github.com/OmShrikhande/LamborginiClone',
    featured: false,
    order: 14,
    date: 'AUG 2022',
  },
]

const categories = [
  { id: 'all', name: 'All Repositories', icon: '⚡' },
  { id: 'fullstack', name: 'Full Stack', icon: '💻' },
  { id: 'ai', name: 'AI & Biometrics', icon: '🧠' },
  { id: 'mobile', name: 'Mobile Apps', icon: '📱' },
  { id: 'web', name: 'Web Experiences', icon: '🌐' },
  { id: 'other', name: 'DevOps & Systems', icon: '☁️' },
] as const

type CategoryId = (typeof categories)[number]['id']

// High-contrast, theme-aware language color badges
function getTagColor(tech: string) {
  const lower = tech.toLowerCase()
  if (lower.includes('python')) return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-300 border-yellow-500/30'
  if (lower.includes('typescript')) return 'bg-blue-500/10 text-blue-600 dark:text-blue-300 border-blue-500/30'
  if (lower.includes('kotlin')) return 'bg-orange-500/10 text-orange-600 dark:text-orange-300 border-orange-500/30'
  if (lower.includes('php')) return 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border-purple-500/30'
  if (lower.includes('mql5') || lower.includes('metatrader'))
    return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/30'
  if (lower.includes('react') || lower.includes('node') || lower.includes('livekit'))
    return 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/30'
  return 'bg-[var(--color-code-bg)] text-[var(--color-text-primary)] border border-[var(--color-surface-border)] font-medium'
}

export default function Projects() {
  const [viewMode, setViewMode] = useState<'corridor' | 'grid'>('corridor')
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'featured' | 'name' | 'date'>('featured')

  usePageSEO({
    title: 'Engineered Projects & Custom Software | Om Shrikhande (Nagpur, India)',
    description:
      'Explore 52+ open-source repositories and production systems by Om Shrikhande. React, React Native, Flutter, Next.js, MERN stack, WebRTC live streaming, and MT5 algorithmic trading bots.',
    canonicalUrl: 'https://omshrikhande.work.gd/projects',
  })

  const filteredProjects = useMemo(() => {
    let filtered =
      selectedCategory === 'all'
        ? projectsData
        : projectsData.filter((p) => p.category === selectedCategory)

    if (searchTerm) {
      const q = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.technologies.some((tech) => tech.toLowerCase().includes(q))
      )
    }

    return filtered.sort((a, b) => {
      if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
      if (sortBy === 'name') return a.title.localeCompare(b.title)
      if (sortBy === 'date') return b.order - a.order
      return 0
    })
  }, [selectedCategory, searchTerm, sortBy])

  // Section scroll tracking for the animated line effect
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  // Featured flagship banner project (Kalasnikavo)
  const flagship = projectsData[0]

  // Lock body scroll and completely hide global page footer while in 3D Corridor mode
  useEffect(() => {
    if (viewMode === 'corridor') {
      const originalOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })

      // Hide the global site footer and back-to-top button while corridor is open
      const globalFooter = document.querySelector('footer:not([data-corridor-footer])') as HTMLElement | null
      const originalFooterDisplay = globalFooter ? globalFooter.style.display : ''
      if (globalFooter) globalFooter.style.display = 'none'

      return () => {
        document.body.style.overflow = originalOverflow
        if (globalFooter) globalFooter.style.display = originalFooterDisplay
      }
    }
  }, [viewMode])

  if (viewMode === 'corridor') {
    return createPortal(
      <div
        id="corridor-viewport-portal"
        className="fixed inset-0 z-[9999] w-screen h-screen overflow-hidden bg-[#050608]"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 9999,
          overflow: 'hidden',
        }}
      >
        <ProjectCorridor3D
          projects={filteredProjects}
          onSwitchToGrid={() => setViewMode('grid')}
          getTagColor={getTagColor}
        />
      </div>,
      document.body
    )
  }

  return (
    <div ref={sectionRef} className="min-h-screen pt-24 pb-20 relative">
      {/* Sticky Scroll Progress Line at Top */}
      <div className="fixed top-16 left-0 right-0 h-0.5 bg-[var(--color-surface-border)] z-30 pointer-events-none">
        <motion.div
          className="h-full bg-[var(--color-accent)] origin-left shadow-[0_0_10px_var(--color-accent-glow)]"
          style={{ scaleX: scaleY }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
              OPEN SOURCE, BUSINESS WEBSITES &amp; CUSTOM SOFTWARE · NAGPUR &amp; GLOBAL
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-[var(--color-text-primary)] tracking-tight mb-3">
              Engineered Projects &amp; Software Systems
            </h1>
            <p className="text-[var(--color-text-secondary)] text-sm sm:text-base leading-relaxed">
              Production systems, cross-platform mobile apps (React Native, Flutter, iOS), business websites, multi-modal biometric security platforms,
              algorithmic trading engines, and scalable full-stack MERN &amp; Linux architectures.
            </p>
          </div>

          {/* ━━━━━━━━━━ INTERACTIVE 3D CORRIDOR HERO PORTAL CTA ━━━━━━━━━━ */}
          <div className="self-start md:self-end shrink-0 relative group pt-2">
            {/* Ambient Multi-Layer Radial Glow / Beacon Waves */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600 via-rose-500 to-red-500 opacity-75 blur-lg group-hover:opacity-100 group-hover:blur-xl transition duration-500 animate-pulse pointer-events-none" />

            {/* Floating Top Pill Badge */}
            <div className="absolute -top-1.5 left-4 z-20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-black/90 border border-red-500/70 text-red-400 shadow-[0_0_12px_rgba(255,30,56,0.6)] flex items-center gap-1.5 pointer-events-none">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
              </span>
              <span>IMMERSIVE 3D EXPERIENCE</span>
            </div>

            {/* Main Interactive Button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setViewMode('corridor')}
              className="relative z-10 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#ff1e38] via-[#e61630] to-[#b30b20] hover:from-[#ff354d] hover:to-[#d61229] text-white shadow-[0_0_35px_rgba(255,30,56,0.6),0_10px_30px_rgba(0,0,0,0.8)] border border-red-400/50 flex items-center gap-4 transition-all overflow-hidden cursor-pointer"
            >
              {/* Animated Light Sweep Shimmer across button face */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform ease-out pointer-events-none" />

              {/* Glowing Holographic Radar / Compass Icon */}
              <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/20 flex items-center justify-center text-white shadow-inner group-hover:rotate-45 transition-transform duration-500 shrink-0">
                <Compass size={22} className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-spin-slow" />
              </div>

              {/* Action Text & Subtitle */}
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-black font-mono tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                    Enter 3D Bending Corridor
                  </span>
                  <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform text-white" />
                </div>
                <span className="text-[11px] font-sans text-red-100/90 font-medium">
                  Walk through the curving cyber gallery (100% Interactive)
                </span>
              </div>
            </motion.button>
          </div>
        </div>

        {/* ━━━━━━━━━━━ FEATURED HERO BANNER CARD ━━━━━━━━━━━ */}
        <div className="mb-12">
          <GlassCard
            variant="elevated"
            glow="blue"
            className="overflow-hidden p-6 sm:p-8 border border-[var(--color-surface-border)] relative"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-[var(--color-accent)] flex items-center gap-1.5 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    FLAGSHIP SECURITY ARCHITECTURE
                  </span>
                  <span className="text-xs font-mono text-[var(--color-text-muted)]">OpenCV · Flask · React</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
                  {flagship.title}
                </h2>

                <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm leading-relaxed max-w-xl">
                  {flagship.longDescription}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {flagship.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 rounded-md text-xs font-mono border ${getTagColor(t)}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-3">
                  <a
                    href={flagship.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-white font-semibold text-xs flex items-center gap-2 transition-opacity shadow-md"
                  >
                    <Github size={15} />
                    <span>View Repository</span>
                  </a>
                  <a
                    href={flagship.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-primary)] border border-[var(--color-surface-border)] font-semibold text-xs flex items-center gap-2 transition-colors"
                  >
                    <ExternalLink size={15} />
                    <span>Documentation</span>
                  </a>
                </div>
              </div>

              {/* Banner Image Preview */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[var(--color-surface-border)] h-56 sm:h-64 bg-[var(--color-code-bg)]">
                <img
                  src={flagship.image}
                  alt={flagship.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget
                    target.onerror = null
                    target.src = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=75&auto=format&fit=crop'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 text-xs font-mono text-[var(--color-accent)] bg-[var(--color-surface)]/90 px-3 py-1.5 rounded-lg border border-[var(--color-surface-border)] backdrop-blur-md">
                  <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" />
                  <span>Multi-Modal Biometric Auth</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* ━━━━━━━━━━━ FILTER & SEARCH BAR ━━━━━━━━━━━ */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-8 pb-6 border-b border-[var(--color-surface-border)]">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-[var(--color-text-muted)] w-4 h-4" />
            <input
              type="text"
              placeholder="Search by title, technology, or domain..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-12 py-2.5 bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] focus:border-[var(--color-accent)] rounded-xl text-xs sm:text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none transition-colors"
            />
            {searchTerm ? (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              >
                Clear
              </button>
            ) : (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-[var(--color-text-muted)] px-1.5 py-0.5 rounded border border-[var(--color-surface-border)]">
                ⌘K
              </span>
            )}
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[var(--color-text-muted)]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'name' | 'date')}
              className="px-3 py-2 bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] rounded-xl text-xs text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
            >
              <option value="featured">Featured First</option>
              <option value="name">Alphabetical</option>
              <option value="date">Chronological</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
                  isSelected
                    ? 'bg-[var(--color-accent)] text-white font-semibold shadow-[0_0_15px_var(--color-accent-glow)]'
                    : 'bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] border border-[var(--color-surface-border)] hover:border-[var(--color-accent-border)]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            )
          })}
        </div>

        {/* Results Counter */}
        <div className="mb-6 flex items-center justify-between text-xs font-mono text-[var(--color-text-secondary)]">
          <span>
            Showing <strong className="text-[var(--color-text-primary)] font-bold">{filteredProjects.length}</strong> of{' '}
            {projectsData.length} repositories
          </span>
          {searchTerm && (
            <span>
              Filtering by: <strong className="text-[var(--color-accent)] font-bold">"{searchTerm}"</strong>
            </span>
          )}
        </div>

        {/* ━━━━━━━━━━━ PROJECTS GRID WITH SIDE LINE EFFECT ━━━━━━━━━━━ */}
        <div className="relative pl-0 lg:pl-6">
          {/* Vertical dynamic timeline scroll line */}
          <div className="hidden lg:block absolute left-0 top-3 bottom-8 w-0.5 bg-[var(--color-surface-border)]">
            <motion.div
              className="w-full bg-[var(--color-accent)] origin-top shadow-[0_0_12px_var(--color-accent-glow)]"
              style={{ scaleY }}
            />
            {/* Glowing tracer node at the top of the line */}
            <div className="absolute -left-1 -top-1 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_10px_var(--color-accent-glow)]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredProjects.map((project, idx) => (
                <GlassCard
                  key={project.id}
                  variant="elevated"
                  interactive
                  glow="blue"
                  className="overflow-hidden flex flex-col justify-between group border border-[var(--color-surface-border)]"
                >
                  <div>
                    {/* Card Thumbnail */}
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

                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[var(--color-surface)] text-[var(--color-accent)] border border-[var(--color-surface-border)] backdrop-blur-md shadow-sm">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 backdrop-blur-md flex items-center gap-1">
                            <Star size={10} className="fill-amber-500 text-amber-500" />
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="absolute top-3 right-3 flex gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors border border-[var(--color-surface-border)] hover:border-[var(--color-accent)]"
                          aria-label={`${project.title} GitHub repo`}
                        >
                          <Github size={15} />
                        </a>
                        <a
                          href={project.liveLink}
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
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[var(--color-text-secondary)] text-xs mt-2 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Footer with language color tags */}
                  <div className="p-5 pt-0">
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-surface-border)]">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className={`px-2.5 py-0.5 rounded text-[11px] font-mono border ${getTagColor(
                            tech
                          )}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
