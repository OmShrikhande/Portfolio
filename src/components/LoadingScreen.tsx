import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Terminal, ShieldAlert, Cpu, Lock, Unlock, Eye, Skull, CheckCircle } from 'lucide-react'

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const rafRef = useRef<number | null>(null)

  const hackStages = [
    {
      pct: 0,
      title: '🚨 CRITICAL ALERT: INTRUSION DETECTED',
      cmd: 'nmap -sV -T4 --script=exploit target_machine',
      detail: 'Probing open ports & local kernel architecture...',
      statusText: 'PROBING_KERNEL_PORTS...',
      thread: '0x7FFF98A2',
      status: 'STATUS: PROBING',
      port: 'PORT_4444: OPEN',
      icon: ShieldAlert,
    },
    {
      pct: 15,
      title: 'BYPASSING FIREWALL & DEFENDER',
      cmd: 'powershell.exe -ExecutionPolicy Bypass -Command "Disable-Defender"',
      detail: 'Privilege escalation to SYSTEM_ROOT: OK',
      statusText: 'ESCALATING_ROOT_PRIVILEGES...',
      thread: '0x7FFF98B4',
      status: 'STATUS: BYPASSING',
      port: 'DEFENDER: DISABLED',
      icon: Lock,
    },
    {
      pct: 30,
      title: 'EXTRACTING CREDENTIALS & TOKENS',
      cmd: 'dump_credentials --all --export=C:\\Users\\AppData\\Cookies',
      detail: 'Chrome, Discord & SSH keys found [42 items dumped]',
      statusText: 'DUMPING_CREDENTIAL_VAULT...',
      thread: '0x7FFF98C9',
      status: 'STATUS: EXTRACTING',
      port: 'STREAM: 4.8MB/s',
      icon: Terminal,
    },
    {
      pct: 45,
      title: 'ACCESSING WEBCAM & HARDWARE SENSORS',
      cmd: 'init_camera_stream --silent --target=front_facing',
      detail: 'Optical feed linked. Keystroke telemetry active.',
      statusText: 'HIJACKING_HARDWARE_SENSORS...',
      thread: '0x7FFF98D1',
      status: 'STATUS: SENSOR_OVERRIDE',
      port: 'WEBCAM: STREAMING',
      icon: Eye,
    },
    {
      pct: 60,
      title: 'OVERCLOCKING CPU & THERMAL SPIKE',
      cmd: 'set_fan_speed --max 100% & stress_cpu --all-cores',
      detail: 'Warning: Motherboard temperature spiking to 88°C...',
      statusText: 'OVERCLOCKING_CPU_CORES...',
      thread: '0x7FFF98EA',
      status: 'STATUS: THERMAL_SPIKE',
      port: 'TEMP: 88°C CRITICAL',
      icon: Cpu,
    },
    {
      pct: 75,
      title: '⚠️ YOUR LAPTOP IS BEING HACKED',
      cmd: 'sudo takeover --host=om-shrikhande-supercluster',
      detail: 'Full root access transferring to Om Shrikhande...',
      statusText: 'EXECUTING_HOST_TAKEOVER...',
      thread: '0x7FFF98F0',
      status: 'STATUS: ROOT_TAKEOVER',
      port: 'ROOT: COMPROMISED',
      icon: Skull,
    },
    {
      pct: 88,
      title: '😉 RELAX... YOUR MACHINE IS SAFE!',
      cmd: 'echo "Welcome! Initializing executive architecture..."',
      detail: 'Zero malicious payload. You are visiting Om Shrikhande\'s Portfolio.',
      statusText: 'PURGING_SIMULATION_PAYLOAD...',
      thread: '0x00000000',
      status: 'STATUS: PURGED',
      port: 'SYSTEM: 100% SECURE',
      icon: Unlock,
    },
    {
      pct: 98,
      title: 'DECRYPTION COMPLETE // WELCOME',
      cmd: 'start_executive_suite --portfolio --mode=production',
      detail: '52+ Repositories loaded. Launching production systems...',
      statusText: 'SYSTEM_READY_LAUNCHING...',
      thread: '0x7FFFFFFF',
      status: 'STATUS: ALL_SYS_OK',
      port: 'STATUS: LAUNCHING',
      icon: CheckCircle,
    },
  ]

  // Determine active stage strictly from current progress
  let activeStep = 0
  for (let i = hackStages.length - 1; i >= 0; i--) {
    if (progress >= hackStages[i].pct) {
      activeStep = i
      break
    }
  }

  const currentStage = hackStages[activeStep]
  const IconComponent = currentStage.icon

  useEffect(() => {
    // High-performance requestAnimationFrame timer (1.85s total)
    // Never drifts, never skips, runs at native 60fps/120fps display refresh
    const duration = 1850
    const startTime = performance.now()

    const animateProgress = (now: number) => {
      const elapsed = now - startTime
      const currentPct = Math.min(Math.floor((elapsed / duration) * 100), 100)
      setProgress(currentPct)

      if (currentPct < 100) {
        rafRef.current = requestAnimationFrame(animateProgress)
      } else {
        setTimeout(() => setLoading(false), 380)
      }
    }

    rafRef.current = requestAnimationFrame(animateProgress)

    // Keyboard shortcut to skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLoading(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    // Hard fallback safety
    const safety = setTimeout(() => setLoading(false), 2600)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('keydown', handleKeyDown)
      clearTimeout(safety)
    }
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07070a] text-white font-mono select-none px-4 sm:px-6 will-change-transform"
        >
          {/* Cyberpunk Scanline Matrix Grid Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255, 30, 56, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 30, 56, 0.12) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Atmospheric Threat Glow */}
          <div
            className={`absolute w-[400px] sm:w-[550px] h-[400px] sm:h-[550px] rounded-full blur-[100px] pointer-events-none transition-colors duration-500 ${
              progress >= 88 ? 'bg-emerald-500/15' : 'bg-rose-600/15'
            }`}
          />

          {/* Skip Button (Top Right) */}
          <button
            onClick={() => setLoading(false)}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 z-30 px-3.5 py-1.5 rounded-lg text-xs font-mono bg-black/60 border border-slate-700/60 text-slate-400 hover:text-white hover:border-rose-500 transition-all flex items-center gap-1.5 backdrop-blur-md"
          >
            <span>Skip Hack</span>
            <span className="text-[10px] text-slate-500">ESC &rarr;</span>
          </button>

          {/* Main Hacking Console Container */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`relative z-10 w-full max-w-2xl rounded-2xl bg-[#0b0c10]/95 border p-5 sm:p-7 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden transition-colors duration-300 ${
              progress >= 88
                ? 'border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.2)]'
                : 'border-rose-500/40 shadow-[0_0_40px_rgba(255,30,56,0.25)]'
            }`}
          >
            {/* Top Hazard Warning Bar */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10 text-xs">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    progress >= 88 ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse'
                  }`}
                />
                <span className="font-bold tracking-widest uppercase flex items-center gap-1.5 text-xs sm:text-sm">
                  {progress >= 88 ? (
                    <span className="text-emerald-400">ACCESS_VERIFIED // OM_SHRIKHANDE</span>
                  ) : (
                    <span className="text-rose-500 flex items-center gap-1.5">
                      <AlertTriangle size={15} />
                      REMOTE_SECURITY_OVERRIDE_IN_PROGRESS
                    </span>
                  )}
                </span>
              </div>
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                  progress >= 88
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}
              >
                {currentStage.port}
              </span>
            </div>

            {/* Fearful Hack Status Banner */}
            <div
              className={`p-3.5 sm:p-4 rounded-xl border mb-4 flex items-center gap-3.5 transition-colors duration-200 ${
                progress >= 88
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                  progress >= 88
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                }`}
              >
                <IconComponent size={20} className={progress < 88 ? 'animate-pulse' : ''} />
              </div>

              <div className="overflow-hidden">
                <p className="text-xs sm:text-sm font-bold tracking-wide font-mono truncate">
                  {currentStage.title}
                </p>
                <p className="text-[11px] sm:text-xs opacity-80 font-mono truncate">
                  {currentStage.detail}
                </p>
              </div>
            </div>

            {/* Live Terminal Command Stream */}
            <div className="bg-black/80 rounded-xl border border-white/10 p-3 sm:p-3.5 mb-5 font-mono text-[11px] sm:text-xs space-y-1.5 overflow-hidden">
              <div className="flex items-center justify-between text-slate-500 text-[10px] border-b border-white/5 pb-1">
                <span>ROOT@LOCAL_TERMINAL: ~/EXPLOIT_KIT</span>
                <span>BASH_V5.2</span>
              </div>
              <p className="text-emerald-400 flex items-center gap-1.5 truncate">
                <span className="text-rose-500 font-bold">&gt;</span>
                <span className="font-semibold">{currentStage.cmd}</span>
              </p>
              <div className="flex items-center justify-between text-slate-500 text-[10px] pt-1">
                <span>THREAD: {currentStage.thread}</span>
                <span className={progress >= 88 ? 'text-emerald-400' : 'text-rose-400'}>
                  {currentStage.status}
                </span>
              </div>
            </div>

            {/* 100% Synchronized Counter & Laser Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      progress >= 88 ? 'bg-emerald-400' : 'bg-rose-500 animate-ping'
                    }`}
                  />
                  <span className="font-semibold text-slate-300">
                    {currentStage.statusText}
                  </span>
                </span>
                <span
                  className={`text-base sm:text-lg font-black font-mono tracking-widest ${
                    progress >= 88 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {progress}%
                </span>
              </div>

              {/* Progress Bar Track with zero CSS lag */}
              <div className="w-full h-3 rounded-full bg-black/80 border border-white/15 p-0.5 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    progress >= 88
                      ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.9)]'
                      : 'bg-gradient-to-r from-rose-600 via-rose-500 to-amber-400 shadow-[0_0_15px_rgba(255,30,56,0.9)]'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Bottom Telemetry Watermark */}
            <div className="mt-4 pt-3 flex items-center justify-between text-[10px] text-slate-500 font-mono border-t border-white/5">
              <span>TARGET_IP: 192.168.1.xxx [LOCAL_SUBNET]</span>
              <span className="text-slate-400">ARCHITECT: OM SHRIKHANDE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
