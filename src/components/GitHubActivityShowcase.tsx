import React from 'react'
import { motion } from 'framer-motion'
import { GitBranch, ExternalLink, Flame, Trophy } from 'lucide-react'
import GlassCard from './GlassCard'

export default function GitHubActivityShowcase() {
  const streakStatsUrl =
    'https://streak-stats.demolab.com/?user=OmShrikhande&hide_border=true&background=0d1117&stroke=a78bfa&ring=7c3aed&fire=c084fc&currStreakNum=ffffff&sideNums=a78bfa&currStreakLabel=a78bfa&sideLabels=888888&dates=888888&border_radius=10'

  const readmeStatsUrl =
    'https://github-readme-stats.vercel.app/api?username=omshrikhande&show_icons=true&hide_border=true&rank_icon=github&include_all_commits=true&count_private=true&bg_color=0d1117&title_color=a78bfa&icon_color=a78bfa&text_color=c9d1d9&border_radius=10'

  const topLangsUrl =
    'https://github-readme-stats.vercel.app/api/top-langs/?username=omshrikhande&layout=compact&hide_border=true&langs_count=8&bg_color=0d1117&title_color=a78bfa&text_color=c9d1d9&border_radius=10'

  return (
    <div className="w-full space-y-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold">
              OPEN-SOURCE ENGINE & TELEMETRY
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--color-text-primary)] tracking-tight flex items-center gap-2.5">
            <span>GitHub Activity & Contribution Matrix</span>
          </h2>
        </div>
        <a
          href="https://github.com/OmShrikhande"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-xs font-mono font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all shadow-sm"
        >
          <GitBranch size={14} className="text-[var(--color-accent)]" />
          <span>github.com/OmShrikhande</span>
          <ExternalLink size={12} />
        </a>
      </div>

      {/* GitHub Real-Time Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Streak Stats */}
        <GlassCard
          variant="elevated"
          glow="accent"
          interactive
          className="p-4 flex flex-col items-center justify-center bg-[#0d1117] border border-slate-800/80"
        >
          <div className="w-full flex items-center justify-between mb-2 text-xs font-mono text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1 text-amber-400 font-semibold">
              <Flame size={14} />
              <span>Commit Streak</span>
            </span>
            <span className="text-[10px] text-slate-400">Streak Engine</span>
          </div>
          <img
            src={streakStatsUrl}
            alt="Om Shrikhande GitHub Streak Stats"
            className="w-full h-auto object-contain rounded-lg"
            loading="lazy"
          />
        </GlassCard>

        {/* General Stats Overview */}
        <GlassCard
          variant="elevated"
          glow="accent"
          interactive
          className="p-4 flex flex-col items-center justify-center bg-[#0d1117] border border-slate-800/80"
        >
          <div className="w-full flex items-center justify-between mb-2 text-xs font-mono text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1 text-[var(--color-accent)] font-semibold">
              <Trophy size={14} />
              <span>Lifetime Metrics</span>
            </span>
            <span className="text-[10px] text-slate-400">Total Commits & PRs</span>
          </div>
          <img
            src={readmeStatsUrl}
            alt="Om Shrikhande GitHub Lifetime Statistics"
            className="w-full h-auto object-contain rounded-lg"
            loading="lazy"
          />
        </GlassCard>

        {/* Top Languages */}
        <GlassCard
          variant="elevated"
          glow="accent"
          interactive
          className="p-4 flex flex-col items-center justify-center bg-[#0d1117] border border-slate-800/80"
        >
          <div className="w-full flex items-center justify-between mb-2 text-xs font-mono text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <GitBranch size={14} />
              <span>Codebase Footprint</span>
            </span>
            <span className="text-[10px] text-slate-400">Top 8 Languages</span>
          </div>
          <img
            src={topLangsUrl}
            alt="Om Shrikhande GitHub Top Languages"
            className="w-full h-auto object-contain rounded-lg"
            loading="lazy"
          />
        </GlassCard>
      </div>
    </div>
  )
}
