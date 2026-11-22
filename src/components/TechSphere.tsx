import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getIconUrl } from '@utils/getIconUrl'
import GlassCard from './GlassCard'
import { Wrench, Code2, Layout, Database, TerminalSquare } from 'lucide-react'

export interface TechItem {
  name: string
  category: 'languages' | 'frontend' | 'backend' | 'tools'
  badgeBg: string
  badgeText: string
  icon?: string
}

export const ALL_TECH_ITEMS: TechItem[] = [
  // Languages
  { name: 'JavaScript', category: 'languages', badgeBg: '#F7DF1E', badgeText: '#000000' },
  { name: 'TypeScript', category: 'languages', badgeBg: '#3178C6', badgeText: '#FFFFFF' },
  { name: 'Java', category: 'languages', badgeBg: '#EA2D2E', badgeText: '#FFFFFF' },
  { name: 'Python', category: 'languages', badgeBg: '#3776AB', badgeText: '#FFFFFF' },
  { name: 'C++', category: 'languages', badgeBg: '#00599C', badgeText: '#FFFFFF' },
  { name: 'PHP', category: 'languages', badgeBg: '#777BB4', badgeText: '#FFFFFF' },
  { name: 'Rust', category: 'languages', badgeBg: '#DEA584', badgeText: '#000000' },

  // Frontend
  { name: 'React', category: 'frontend', badgeBg: '#61DAFB', badgeText: '#000000' },
  { name: 'Next.js', category: 'frontend', badgeBg: '#000000', badgeText: '#FFFFFF' },
  { name: 'React Native', category: 'frontend', badgeBg: '#61DAFB', badgeText: '#000000' },
  { name: 'Flutter', category: 'frontend', badgeBg: '#02569B', badgeText: '#FFFFFF' },
  { name: 'Tailwind CSS', category: 'frontend', badgeBg: '#06B6D4', badgeText: '#FFFFFF' },
  { name: 'Bootstrap', category: 'frontend', badgeBg: '#7952B3', badgeText: '#FFFFFF' },

  // Backend & Database
  { name: 'Node.js', category: 'backend', badgeBg: '#339933', badgeText: '#FFFFFF' },
  { name: 'Express', category: 'backend', badgeBg: '#1a1a1a', badgeText: '#FFFFFF' },
  { name: 'Spring Boot', category: 'backend', badgeBg: '#6DB33F', badgeText: '#FFFFFF' },
  { name: 'Django', category: 'backend', badgeBg: '#092E20', badgeText: '#FFFFFF' },
  { name: 'MongoDB', category: 'backend', badgeBg: '#47A248', badgeText: '#FFFFFF' },
  { name: 'MySQL', category: 'backend', badgeBg: '#4479A1', badgeText: '#FFFFFF' },
  { name: 'PostgreSQL', category: 'backend', badgeBg: '#4169E1', badgeText: '#FFFFFF' },
  { name: 'Redis', category: 'backend', badgeBg: '#DC382D', badgeText: '#FFFFFF' },
  { name: 'Firebase', category: 'backend', badgeBg: '#FFCA28', badgeText: '#000000' },

  // Tools & Platforms
  { name: 'Git', category: 'tools', badgeBg: '#F05032', badgeText: '#FFFFFF' },
  { name: 'Linux', category: 'tools', badgeBg: '#FCC624', badgeText: '#000000' },
  { name: 'Docker', category: 'tools', badgeBg: '#2496ED', badgeText: '#FFFFFF' },
  { name: 'AWS', category: 'tools', badgeBg: '#FF9900', badgeText: '#000000' },
  { name: 'WebRTC', category: 'tools', badgeBg: '#333333', badgeText: '#FFFFFF' },
  { name: 'VS Code', category: 'tools', badgeBg: '#007ACC', badgeText: '#FFFFFF' },
  { name: 'Arduino', category: 'tools', badgeBg: '#00979D', badgeText: '#FFFFFF' },
  { name: 'Expo', category: 'tools', badgeBg: '#000020', badgeText: '#FFFFFF' },
]

export default function TechSphere() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'languages' | 'frontend' | 'backend' | 'tools'>('all')

  const categories = [
    { id: 'all', label: 'All Stack', count: ALL_TECH_ITEMS.length, icon: Wrench },
    { id: 'languages', label: 'Languages', count: 7, icon: Code2 },
    { id: 'frontend', label: 'Frontend', count: 6, icon: Layout },
    { id: 'backend', label: 'Backend & DB', count: 9, icon: Database },
    { id: 'tools', label: 'Tools & Cloud', count: 8, icon: TerminalSquare },
  ]

  const filteredItems =
    activeCategory === 'all'
      ? ALL_TECH_ITEMS
      : ALL_TECH_ITEMS.filter(item => item.category === activeCategory)

  return (
    <div className="w-full pt-2 pb-6 space-y-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold">
              ENGINEERING FOUNDATIONS
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--color-text-primary)] tracking-tight flex items-center gap-2.5">
            <span>Tech Stack & Tools</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-md leading-relaxed">
          Full production suite spanning systems engineering, modern reactive frontends, concurrent backends, and low-latency infrastructure.
        </p>
      </div>

      {/* GitHub Badge Showcase Strip (Faithful recreation of Om's GitHub README) */}
      <GlassCard variant="default" className="p-4 sm:p-5 overflow-hidden">
        <div className="space-y-4">
          {/* Languages */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider block font-semibold">
              Languages
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_TECH_ITEMS.filter(i => i.category === 'languages').map(item => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-md text-[11px] font-bold font-mono tracking-wide shadow-sm hover:scale-105 transition-transform cursor-default"
                  style={{ backgroundColor: item.badgeBg, color: item.badgeText }}
                >
                  {item.name.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div className="space-y-2 pt-2 border-t border-[var(--color-surface-border)]">
            <span className="text-[11px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider block font-semibold">
              Frontend & Mobile
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_TECH_ITEMS.filter(i => i.category === 'frontend').map(item => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-md text-[11px] font-bold font-mono tracking-wide shadow-sm hover:scale-105 transition-transform cursor-default"
                  style={{ backgroundColor: item.badgeBg, color: item.badgeText }}
                >
                  {item.name.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* Backend & DB */}
          <div className="space-y-2 pt-2 border-t border-[var(--color-surface-border)]">
            <span className="text-[11px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider block font-semibold">
              Backend & Database
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_TECH_ITEMS.filter(i => i.category === 'backend').map(item => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-md text-[11px] font-bold font-mono tracking-wide shadow-sm hover:scale-105 transition-transform cursor-default"
                  style={{ backgroundColor: item.badgeBg, color: item.badgeText }}
                >
                  {item.name.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="space-y-2 pt-2 border-t border-[var(--color-surface-border)]">
            <span className="text-[11px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider block font-semibold">
              Tools & Platforms
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_TECH_ITEMS.filter(i => i.category === 'tools').map(item => (
                <span
                  key={item.name}
                  className="px-3 py-1 rounded-md text-[11px] font-bold font-mono tracking-wide shadow-sm hover:scale-105 transition-transform cursor-default"
                  style={{ backgroundColor: item.badgeBg, color: item.badgeText }}
                >
                  {item.name.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Interactive Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map(cat => {
          const Icon = cat.icon
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[var(--color-accent)] text-white shadow-[0_0_15px_var(--color-accent-glow)]'
                  : 'bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-border)]'
              }`}
            >
              <Icon size={13} />
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-black/25 text-white' : 'bg-[var(--color-surface-hover)] text-[var(--color-text-muted)]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Grid of Interactive Tech Cards */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((tech, idx) => {
            const iconUrl = getIconUrl(tech.name)
            return (
              <motion.div
                layout
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, delay: idx * 0.02 }}
                whileHover={{ y: -3, scale: 1.03 }}
                className="group relative bg-[var(--color-surface)] backdrop-blur-md border border-[var(--color-surface-border)] p-3.5 sm:p-4 rounded-2xl flex flex-col items-center justify-center gap-2.5 hover:border-[var(--color-accent-border)] hover:bg-[var(--color-surface-hover)] transition-all duration-300 shadow-sm"
              >
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-surface-border)] group-hover:border-[var(--color-accent-border)] transition-colors">
                  <img
                    src={iconUrl}
                    alt={tech.name}
                    className="w-6 h-6 sm:w-7 sm:h-7 object-contain z-10 transition-transform duration-200 group-hover:scale-110 drop-shadow-sm"
                    loading="lazy"
                  />
                </div>
                <div className="text-center">
                  <span className="text-xs font-semibold text-[var(--color-text-primary)] block font-mono">
                    {tech.name}
                  </span>
                  <span className="text-[10px] text-[var(--color-text-muted)] font-mono capitalize">
                    {tech.category === 'backend' ? 'Backend / DB' : tech.category}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
