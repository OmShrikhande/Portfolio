import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Terminal,
  Activity,
  ShieldCheck,
  Radio,
  User,
  Check,
  Copy,
  Cpu,
  Wifi,
  ExternalLink,
} from 'lucide-react'
import { useTheme } from '@theme/ThemeContext'

export default function HeroSystemConsole() {
  const { mode, colors } = useTheme()
  const [activeTab, setActiveTab] = useState<'trading' | 'biometrics' | 'webrtc' | 'profile'>('trading')
  const [copied, setCopied] = useState(false)
  const [tickerTime, setTickerTime] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTickerTime(
        now.toTimeString().split(' ')[0] +
          '.' +
          Math.floor(now.getMilliseconds() / 10).toString().padStart(2, '0')
      )
    }
    update()
    const interval = setInterval(update, 100)
    return () => clearInterval(interval)
  }, [])

  const copyCommand = () => {
    navigator.clipboard.writeText('npx om-shrikhande')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full max-w-xl mx-auto relative select-none">
      {/* Subtle Ambient Accent Backlight */}
      <div
        className="absolute -inset-1.5 rounded-2xl blur-2xl opacity-40 pointer-events-none transition-all duration-500"
        style={{
          background: `radial-gradient(circle, ${colors.accentGlow} 0%, transparent 70%)`,
        }}
      />

      {/* Main Glass Console Card with Silver Chrome Bevel */}
      <div className="relative rounded-2xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-chrome-border)] shadow-[inset_0_1px_1px_0_var(--color-chrome-highlight),0_25px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-colors duration-400">
        {/* Terminal Chrome Window Top Bar */}
        <div className="px-4 py-3 bg-[var(--color-charcoal)] border-b border-[var(--color-chrome-border)] flex items-center justify-between shadow-[inset_0_1px_0_0_var(--color-chrome-highlight)]">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full inline-block border"
              style={{
                backgroundColor: colors.accent,
                borderColor: colors.accentHover,
              }}
            />
            <span className="w-3 h-3 rounded-full bg-neutral-600 inline-block border border-neutral-500/30" />
            <span className="w-3 h-3 rounded-full bg-neutral-700 inline-block border border-neutral-600/30" />
            <span className="text-[11px] font-mono text-[var(--color-text-secondary)] ml-2 hidden sm:inline-block">
              cluster-node-01.omshrikhande.internal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--color-accent-subtle)] border border-[var(--color-accent-border)] text-[10px] font-mono text-[var(--color-accent)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
              <span>LIVE · 14ms</span>
            </div>
            <button
              onClick={copyCommand}
              className="p-1 rounded text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              title="Copy npx command"
            >
              {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
            </button>
          </div>
        </div>

        {/* Tab Navigation Bar */}
        <div className="flex items-center gap-1 px-3 py-2 bg-[var(--color-code-bg)] border-b border-[var(--color-surface-border)] overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('trading')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
              activeTab === 'trading'
                ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border)] shadow-sm font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/[0.04]'
            }`}
          >
            <Activity size={13} className="text-[var(--color-accent)]" />
            <span>zdron-engine.py</span>
          </button>

          <button
            onClick={() => setActiveTab('biometrics')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
              activeTab === 'biometrics'
                ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border)] shadow-sm font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/[0.04]'
            }`}
          >
            <ShieldCheck size={13} className="text-[var(--color-accent)]" />
            <span>kalasnikavo.cv</span>
          </button>

          <button
            onClick={() => setActiveTab('webrtc')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
              activeTab === 'webrtc'
                ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border)] shadow-sm font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/[0.04]'
            }`}
          >
            <Radio size={13} className="text-[var(--color-accent)]" />
            <span>proxstream-sfu.ts</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
              activeTab === 'profile'
                ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent-border)] shadow-sm font-semibold'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-black/[0.04]'
            }`}
          >
            <User size={13} className="text-[var(--color-accent)]" />
            <span>architect.json</span>
          </button>
        </div>

        {/* Tab Content Display Area */}
        <div className="p-5 font-mono text-xs text-[var(--color-text-primary)] min-h-[300px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {/* TAB 1: Algorithmic Trading Core */}
            {activeTab === 'trading' && (
              <motion.div
                key="trading"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3.5"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[var(--color-surface-border)]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-ping" />
                    <span className="text-[var(--color-accent)] font-bold">ALGORITHMIC TRADING BOT</span>
                  </div>
                  <span className="text-[var(--color-text-muted)] text-[11px]">MetaTrader 5 Headless Engine</span>
                </div>

                {/* Real-Time Market Ticks */}
                <div className="grid grid-cols-3 gap-2.5 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">EUR/USD Spread</span>
                    <span className="text-[var(--color-accent)] font-bold text-sm">0.2 pips</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">Drawdown Model</span>
                    <span className="text-[var(--color-text-primary)] font-bold text-sm">0.00% Zero</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">Correlation Pairs</span>
                    <span className="text-[var(--color-accent)] font-bold text-sm">28 Analyzed</span>
                  </div>
                </div>

                {/* Terminal Stream Output */}
                <div className="p-3 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] space-y-1.5 text-[11px] leading-relaxed">
                  <div className="text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-accent)]">INFO:</span> Headless MT5 socket connected via IPC
                  </div>
                  <div className="text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-text-primary)]">ANALYZE:</span> Volatility breakout threshold matched on XAU/USD
                  </div>
                  <div className="text-[var(--color-text-primary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-accent)] font-semibold">TELEGRAM_DISPATCH:</span> Signal webhook dispatched to channels
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: Biometrics & Computer Vision */}
            {activeTab === 'biometrics' && (
              <motion.div
                key="biometrics"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3.5"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[var(--color-surface-border)]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-ping" />
                    <span className="text-[var(--color-accent)] font-bold">KALASNIKAVO BIOMETRIC SUITE</span>
                  </div>
                  <span className="text-[var(--color-text-muted)] text-[11px]">OpenCV · Facial & Fingerprint</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">Landmark Mesh</span>
                    <span className="text-[var(--color-accent)] font-bold text-sm">468 Points</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">Verification Score</span>
                    <span className="text-emerald-500 font-bold text-sm">99.82%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">1:N Query Latency</span>
                    <span className="text-[var(--color-text-primary)] font-bold text-sm">41ms</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] space-y-1.5 text-[11px] leading-relaxed">
                  <div className="text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-accent)]">OPENCV:</span> High-resolution video frame extracted (1080p@60fps)
                  </div>
                  <div className="text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-text-primary)]">EMBEDDING:</span> 512-dim facial tensor generated via deep pipeline
                  </div>
                  <div className="text-[var(--color-accent)] font-semibold">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span>SUCCESS: Identity verified with multi-modal fingerprint confirmation</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: WebRTC & Low-Latency Streaming */}
            {activeTab === 'webrtc' && (
              <motion.div
                key="webrtc"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3.5"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[var(--color-surface-border)]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-ping" />
                    <span className="text-[var(--color-accent)] font-bold">PROXSTREAM & LIVEKIT CLUSTER</span>
                  </div>
                  <span className="text-[var(--color-text-muted)] text-[11px]">Selective Forwarding Unit</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">Media Latency</span>
                    <span className="text-[var(--color-accent)] font-bold text-sm">180ms</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">Packet Loss Rate</span>
                    <span className="text-emerald-500 font-bold text-sm">0.00%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)]">
                    <span className="text-[var(--color-text-muted)] block text-[10px]">VPS SFU Health</span>
                    <span className="text-[var(--color-text-primary)] font-bold text-sm">Optimal</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] space-y-1.5 text-[11px] leading-relaxed">
                  <div className="text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-accent)]">ICE:</span> Candidate pair selected: srflx UDP port negotiated
                  </div>
                  <div className="text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-text-primary)]">CODEC:</span> H.264 & Opus high-fidelity transcode active
                  </div>
                  <div className="text-[var(--color-text-primary)]">
                    <span className="text-[var(--color-text-muted)]">[{tickerTime}]</span>{' '}
                    <span className="text-[var(--color-accent)]">DOCKER:</span> 2 VPS deployment nodes auto-balanced
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: Developer Specification / Profile */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3.5"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-[var(--color-surface-border)]">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-[var(--color-surface-border)] flex-shrink-0 shadow-md">
                    <img
                      src="/images/om-formal.jpg"
                      alt="Om Shrikhande"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--color-text-primary)]">Om Shrikhande</h4>
                    <p className="text-[11px] text-[var(--color-accent)] font-mono">Full-Stack Engineer & System Architect</p>
                  </div>
                  <div className="ml-auto text-right text-[11px] text-[var(--color-text-muted)]">
                    <span>Nagpur, India</span>
                  </div>
                </div>

                {/* Structured JSON representation */}
                <div className="p-3 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] text-[11px] space-y-1 leading-relaxed">
                  <p>
                    <span className="text-[var(--color-accent)]">"degree"</span>: <span className="text-[var(--color-text-secondary)]">"B.Tech in Computer Science & Engineering"</span>,
                  </p>
                  <p>
                    <span className="text-[var(--color-accent)]">"public_repositories"</span>: <span className="text-[var(--color-text-primary)] font-bold">52</span>,
                  </p>
                  <p>
                    <span className="text-[var(--color-accent)]">"specializations"</span>: [
                    <span className="text-[var(--color-text-secondary)]">"Algorithmic Trading"</span>,{' '}
                    <span className="text-[var(--color-text-secondary)]">"Biometrics & CV"</span>,{' '}
                    <span className="text-[var(--color-text-secondary)]">"WebRTC"</span>,{' '}
                    <span className="text-[var(--color-text-secondary)]">"React 19"</span>]
                  </p>
                  <p>
                    <span className="text-[var(--color-accent)]">"status"</span>: <span className="text-emerald-500 font-semibold">"Available for High-Impact Roles"</span>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Command Footer Strip */}
          <div className="pt-3 mt-3 border-t border-[var(--color-surface-border)] flex items-center justify-between text-[11px] text-[var(--color-text-muted)]">
            <div className="flex items-center gap-2">
              <Terminal size={12} className="text-[var(--color-accent)]" />
              <span>Run in terminal:</span>
              <code className="text-[var(--color-text-primary)] bg-[var(--color-code-bg)] px-2 py-0.5 rounded border border-[var(--color-surface-border)] font-mono">
                npx om-shrikhande
              </code>
            </div>

            <button
              onClick={copyCommand}
              className="text-[11px] text-[var(--color-accent)] hover:underline transition-colors flex items-center gap-1 font-mono"
            >
              <span>{copied ? 'Copied' : 'Copy command'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
