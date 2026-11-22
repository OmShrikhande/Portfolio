import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, User, Briefcase, Mail, Terminal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollProgress from '@components/ScrollProgress'
import SeasonSwitcher from '@components/SeasonSwitcher'
import ThemeToggle from '@components/ThemeToggle'
import { useTheme } from '@theme/ThemeContext'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { mode } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: User },
    { name: 'Projects', path: '/projects', icon: Briefcase },
    { name: 'Terminal', path: '/terminal', icon: Terminal },
    { name: 'Contact', path: '/contact', icon: Mail },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <>
      <ScrollProgress />
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--color-bg)]/85 backdrop-blur-2xl py-3 border-b border-[var(--color-surface-border)] shadow-[0_10px_30px_rgba(0,0,0,0.2)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center max-w-7xl">
          {/* Logo / Brand with Avatar */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            aria-label="Om Shrikhande - Home"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[var(--color-surface-border)] group-hover:border-[var(--color-accent)] transition-colors shadow-sm">
              <img
                src="/images/om-portrait.jpg"
                alt="Om Shrikhande"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[var(--color-text-primary)] tracking-tight text-sm font-sans group-hover:text-[var(--color-accent)] transition-colors">
                Om Shrikhande
              </span>
              <span className="text-[10px] text-[var(--color-accent)] font-mono tracking-wider">
                Full-Stack Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Items & Theme Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <ul className="flex items-center gap-1 bg-[var(--color-surface)]/80 backdrop-blur-xl p-1.5 rounded-full border border-[var(--color-surface-border)] shadow-[inset_0_1px_0_0_var(--color-chrome-highlight)]">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.path)
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                        active
                          ? 'text-[var(--color-text-primary)] font-semibold'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/[0.04]'
                      }`}
                    >
                      {active && (
                        <motion.div
                          layoutId="activeNavIndicator"
                          className="absolute inset-0 bg-[var(--color-accent-subtle)] rounded-full border border-[var(--color-accent-border)] shadow-[0_0_15px_var(--color-accent-glow)]"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <Icon size={14} className="relative z-10" />
                      <span className="relative z-10">{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            {/* Theme Toggle (Light <-> Dark) */}
            <ThemeToggle />

            {/* Seasonal Atmosphere Switcher - commented out as requested */}
            {/* <SeasonSwitcher /> */}
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            {/* <SeasonSwitcher /> */}
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-[var(--color-text-primary)] transition-colors"
              aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-b border-[var(--color-surface-border)] bg-[var(--color-bg)]/95 backdrop-blur-3xl px-6 py-6"
            >
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const active = isActive(item.path)
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? 'bg-[var(--color-accent-subtle)] text-[var(--color-text-primary)] font-semibold border border-[var(--color-accent-border)]'
                            : 'text-[var(--color-text-secondary)] hover:bg-black/5 hover:text-[var(--color-text-primary)]'
                        }`}
                      >
                        <Icon size={18} className="text-[var(--color-accent)]" />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}
