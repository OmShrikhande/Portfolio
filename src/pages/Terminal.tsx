import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal as TerminalIcon, Sparkles, Send, ExternalLink, Moon, Sun, Mail } from 'lucide-react'
import { useTheme } from '@theme/ThemeContext'
import { usePageSEO } from '@hooks/usePageSEO'

interface CommandOutput {
  id: string
  command: string
  output: React.ReactNode
  timestamp: string
}

export default function Terminal() {
  const { mode, setMode, toggleTheme } = useTheme()

  usePageSEO({
    title: 'Interactive UNIX Terminal | Om Shrikhande',
    description:
      'Interactive retro UNIX developer terminal for Om Shrikhande portfolio. Explore developer skills, repositories, and experience through a CLI interface.',
    canonicalUrl: 'https://omshrikhande.work.gd/terminal',
  })

  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [outputs, setOutputs] = useState<CommandOutput[]>([
    {
      id: 'initial',
      command: 'welcome',
      timestamp: new Date().toLocaleTimeString(),
      output: (
        <div className="space-y-2 text-[var(--color-text-primary)]">
          <p className="text-[var(--color-accent)] font-bold">
            Om Shrikhande — Full-Stack Engineer & System Architect Terminal v2.6
          </p>
          <p className="text-[var(--color-text-secondary)] text-xs">
            Type <span className="text-[var(--color-accent)] font-semibold">help</span> to view all commands, or try{' '}
            <span className="text-[var(--color-accent)] underline">contact</span> (opens direct email),{' '}
            <span className="text-[var(--color-accent)]">matrix</span>,{' '}
            <span className="text-[var(--color-accent)]">ping</span>,{' '}
            <span className="text-[var(--color-accent)]">theme light</span>, or{' '}
            <span className="text-[var(--color-accent)]">cat resume</span>.
          </p>
        </div>
      ),
    },
  ])

  // Internal console scroll reference to isolate scrolling from window scroll
  const consoleBodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Scroll ONLY the inner console container — never jumps the page window!
  useEffect(() => {
    if (consoleBodyRef.current) {
      consoleBodyRef.current.scrollTop = consoleBodyRef.current.scrollHeight
    }
  }, [outputs])

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim()
    const lower = trimmed.toLowerCase()
    const args = lower.split(' ')
    const primary = args[0]
    const timestamp = new Date().toLocaleTimeString()

    let result: React.ReactNode = null

    // 1. Casual Greetings & Hellos (Fixes "hii" not recognized)
    if (['hi', 'hii', 'hiii', 'hello', 'hey', 'heyy', 'yo', 'sup', 'gm', 'gn'].includes(primary)) {
      result = (
        <div className="space-y-1.5 text-xs font-mono text-[var(--color-text-primary)]">
          <p className="text-[var(--color-accent)] font-bold">👋 Hello there! Welcome to Om's interactive console.</p>
          <p className="text-[var(--color-text-secondary)]">
            I build low-latency WebRTC platforms, algorithmic trading bots, and computer vision biometrics.
          </p>
          <p className="text-[var(--color-text-muted)]">
            Try typing <span className="text-[var(--color-accent)] font-semibold">contact</span> to open my email,{' '}
            <span className="text-[var(--color-accent)] font-semibold">matrix</span> for digital rain, or{' '}
            <span className="text-[var(--color-accent)] font-semibold">help</span> for the full command manual.
          </p>
        </div>
      )
    }
    // 2. Clear Screen
    else if (primary === 'clear' || primary === 'cls') {
      setOutputs([])
      return
    }
    // 3. Direct Contact & Mail Trigger (Opens native email client directly!)
    else if (['contact', 'mail', 'email', 'sendmail', 'hire', 'collab'].includes(primary)) {
      const subject = primary === 'hire' ? 'Hiring Inquiry - Om Shrikhande' : 'Engineering Inquiry via Terminal'
      const mailtoUrl = `mailto:omshrikhande@gmail.com?subject=${encodeURIComponent(subject)}`

      // Automatically trigger email client
      try {
        window.open(mailtoUrl, '_self')
      } catch (err) {
        window.location.href = mailtoUrl
      }

      result = (
        <div className="space-y-2 text-xs font-mono text-[var(--color-text-primary)]">
          <p className="text-emerald-500 font-bold flex items-center gap-1.5">
            <Mail size={14} />
            <span>✓ Triggered default mail client (mailto:omshrikhande@gmail.com)</span>
          </p>
          <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] space-y-1">
            <p><span className="text-[var(--color-accent)] font-semibold">Email:</span> <a href={mailtoUrl} className="underline hover:text-[var(--color-accent)]">omshrikhande@gmail.com</a></p>
            <p><span className="text-[var(--color-accent)] font-semibold">Phone:</span> +91 89565 14172</p>
            <p><span className="text-[var(--color-accent)] font-semibold">LinkedIn:</span> <a href="https://linkedin.com/in/om-shrikhande-37108926a" target="_blank" rel="noreferrer" className="underline hover:text-[var(--color-accent)]">linkedin.com/in/om-shrikhande-37108926a</a></p>
            <p><span className="text-[var(--color-accent)] font-semibold">GitHub:</span> <a href="https://github.com/OmShrikhande" target="_blank" rel="noreferrer" className="underline hover:text-[var(--color-accent)]">github.com/OmShrikhande</a></p>
            <p><span className="text-[var(--color-accent)] font-semibold">Location:</span> Nagpur, Maharashtra, India (Open to Remote Worldwide)</p>
          </div>
        </div>
      )
    }
    // 4. Matrix Digital Rain Simulation
    else if (primary === 'matrix') {
      result = (
        <div className="font-mono text-xs space-y-1 text-emerald-400 select-none">
          <p className="text-emerald-300 font-bold">01001111 01001101 00100000 01010011 01001000 01010010 01001001</p>
          <p className="opacity-90">λ 0x7F WebRTC_SFU :: [CLUSTER_ONLINE] :: 100K Concurrent Streams</p>
          <p className="opacity-80">λ 0x8A MetaTrader5_IPC :: [EXECUTION_OK] :: Drawdown: 0.00%</p>
          <p className="opacity-70">λ 0x9B Biometric_CV :: [FACIAL_LANDMARKS_LOCKED] :: 128-D Vector Verified</p>
          <p className="opacity-60">λ 0xAA Redis_Cache :: [HIT_RATIO: 99.4%] :: 1.2ms latency</p>
          <p className="text-emerald-300 font-semibold mt-2">"Wake up, Neo... The systems are architected with precision."</p>
        </div>
      )
    }
    // 5. Live Theme Switcher Command
    else if (primary === 'theme') {
      const target = args[1]
      if (target === 'light') {
        setMode('light')
        result = <p className="text-emerald-500 text-xs font-mono">🎨 Theme switched to: <strong>LIGHT (Warm Ivory & Crimson)</strong></p>
      } else if (target === 'dark') {
        setMode('dark')
        result = <p className="text-emerald-500 text-xs font-mono">🎨 Theme switched to: <strong>DARK (Monochrome, Silver Chrome & Neon Red)</strong></p>
      } else {
        toggleTheme()
        result = <p className="text-emerald-500 text-xs font-mono">🎨 Theme toggled successfully.</p>
      }
    }
    // 6. Network Ping Latency Simulation
    else if (primary === 'ping') {
      result = (
        <div className="text-xs font-mono space-y-1 text-[var(--color-text-primary)]">
          <p className="text-[var(--color-text-secondary)]">PING livekit.omshrikhande.internal (10.0.8.12): 56 data bytes</p>
          <p className="text-emerald-500">64 bytes from 10.0.8.12: icmp_seq=0 ttl=64 time=0.84 ms</p>
          <p className="text-emerald-500">64 bytes from 10.0.8.12: icmp_seq=1 ttl=64 time=0.91 ms</p>
          <p className="text-emerald-500">64 bytes from 10.0.8.12: icmp_seq=2 ttl=64 time=0.76 ms</p>
          <p className="text-[var(--color-accent)] font-semibold mt-1">--- 10.0.8.12 ping stats --- 0.0% packet loss, min/avg/max = 0.76/0.83/0.91 ms</p>
        </div>
      )
    }
    // 7. Mock cURL / Fetch Endpoint
    else if (primary === 'curl' || primary === 'fetch') {
      result = (
        <pre className="text-xs font-mono p-3 rounded-lg bg-[var(--color-surface)] border border-[var(--color-surface-border)] text-emerald-400 overflow-x-auto">
          {`HTTP/2 200 OK
content-type: application/json; charset=utf-8
cache-control: s-maxage=3600, stale-while-revalidate

{
  "engineer": "Om Shrikhande",
  "status": "AVAILABLE_FOR_HIGH_IMPACT_ROLES",
  "repositories": 52,
  "stack": ["React 19", "TypeScript", "Node.js", "Python", "WebRTC", "Docker"],
  "integrity": "VERIFIED_ARCHITECT"
}`}
        </pre>
      )
    }
    // 8. Sudo / Security Easter Egg
    else if (primary === 'sudo' || lower.includes('rm -rf')) {
      result = (
        <div className="text-xs font-mono text-rose-500 space-y-1">
          <p className="font-bold">🛡️ Security Alert: [PERMISSION_DENIED]</p>
          <p>User 'guest' is not in the sudoers file. Nice try, agent!</p>
          <p className="text-[var(--color-text-secondary)]">Om's distributed production nodes are immutable and guarded by zero-trust policies.</p>
        </div>
      )
    }
    // 9. Inspiring Architecture Quote
    else if (primary === 'quote' || primary === 'inspire') {
      const quotes = [
        `"Simplicity is prerequisite for reliability." — Edsger W. Dijkstra`,
        `"Make it work, make it right, make it fast." — Kent Beck`,
        `"Concurrency is not parallelism, but it enables it." — Rob Pike`,
        `"Clean code always looks like it was written by someone who cares." — Robert C. Martin`,
      ]
      const chosen = quotes[Math.floor(Math.random() * quotes.length)]
      result = <p className="text-amber-400 text-xs font-mono italic">{chosen}</p>
    }
    // 10. Cat Resume / CV Trigger
    else if (primary === 'resume' || lower === 'cat resume' || lower === 'cat cv') {
      const a = document.createElement('a')
      a.href = '/CV curicullum vite.pdf'
      a.download = 'Om_Shrikhande_CV.pdf'
      a.click()

      result = (
        <div className="space-y-2 text-xs font-mono text-[var(--color-text-primary)]">
          <p className="text-emerald-500 font-bold">📄 Triggered download for Om_Shrikhande_CV.pdf</p>
          <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-surface-border)] space-y-1 text-left">
            <p className="text-[var(--color-accent)] font-bold text-sm">OM SHRIKHANDE</p>
            <p className="text-[var(--color-text-secondary)]">B.Tech in Computer Science & Engineering · S.B. Jain Institute</p>
            <p className="text-[var(--color-text-secondary)]">Full-Stack Architect · 4+ Years Experience · 52+ GitHub Repositories</p>
            <p className="text-[var(--color-text-muted)] pt-1">Direct link: <a href="/CV curicullum vite.pdf" target="_blank" className="underline text-[var(--color-accent)]">/CV curicullum vite.pdf</a></p>
          </div>
        </div>
      )
    }
    // 11. Whoami
    else if (primary === 'whoami') {
      result = (
        <div className="space-y-1.5 text-xs text-[var(--color-text-primary)] font-mono">
          <p><span className="text-[var(--color-accent)] font-bold">Name:</span> Om Shrikhande</p>
          <p><span className="text-[var(--color-accent)] font-bold">Role:</span> Full-Stack Software Engineer & System Architect</p>
          <p><span className="text-[var(--color-accent)] font-bold">Location:</span> Nagpur, Maharashtra, India</p>
          <p><span className="text-[var(--color-accent)] font-bold">Education:</span> B.Tech in Computer Science & Engineering</p>
          <p><span className="text-[var(--color-accent)] font-bold">Core Focus:</span> Concurrency, Algorithmic Trading Bots, Computer Vision Biometrics, WebRTC</p>
        </div>
      )
    }
    // 12. Skills
    else if (primary === 'skills' || primary === 'stack') {
      result = (
        <div className="space-y-2 text-xs font-mono text-[var(--color-text-primary)]">
          <p className="text-[var(--color-accent)] font-bold">🛠️ Technical Skill Matrix:</p>
          <p><span className="text-[var(--color-text-muted)]">Frontend:</span> React 19, TypeScript, Next.js, Tailwind CSS, Three.js, Framer Motion</p>
          <p><span className="text-[var(--color-text-muted)]">Backend:</span> Node.js, Express, Python (OpenCV/TensorFlow/Flask), PHP, REST, WebSockets</p>
          <p><span className="text-[var(--color-text-muted)]">Databases:</span> PostgreSQL, MongoDB, Redis, MySQL</p>
          <p><span className="text-[var(--color-text-muted)]">Real-Time & Cloud:</span> LiveKit WebRTC SFU, Docker, Linux VPS Orchestration, AWS</p>
          <p><span className="text-[var(--color-text-muted)]">Mobile:</span> Kotlin (Android Accessibility SDK), React Native, Flutter</p>
        </div>
      )
    }
    // 13. Projects
    else if (primary === 'projects' || primary === 'repos') {
      result = (
        <div className="space-y-1.5 text-xs font-mono text-[var(--color-text-primary)]">
          <p className="text-emerald-500 font-bold">📦 Key Repositories (52+ Total on GitHub):</p>
          <p>1. <span className="font-semibold text-[var(--color-accent)]">ProxStream</span> - 24/7 WebRTC Live video streaming platform & LiveKit VPS</p>
          <p>2. <span className="font-semibold text-[var(--color-accent)]">Capita Prime</span> - Clinical diagnostic management & EHR system</p>
          <p>3. <span className="font-semibold text-[var(--color-accent)]">gym-management-system</span> - Turnstile gate & member billing suite</p>
          <p>4. <span className="font-semibold text-[var(--color-accent)]">kalasnikavo</span> - Dual biometric facial landmark & fingerprint recognition</p>
          <p>5. <span className="font-semibold text-[var(--color-accent)]">zdron & headless-MT5</span> - Zero-drawdown MetaTrader 5 execution engines</p>
          <p>6. <span className="font-semibold text-[var(--color-accent)]">eva-droping</span> - Zero-cloud encrypted local Wi-Fi file transfer</p>
          <p className="text-[var(--color-text-secondary)] mt-2">Explore all: <a href="https://github.com/OmShrikhande" target="_blank" rel="noreferrer" className="underline text-[var(--color-accent)]">github.com/OmShrikhande</a></p>
        </div>
      )
    }
    // 14. Trading
    else if (primary === 'trading') {
      result = (
        <div className="space-y-1.5 text-xs font-mono text-[var(--color-text-primary)]">
          <p className="text-amber-500 font-bold">⚡ Algorithmic Trading Engines & FinTech:</p>
          <p>&gt; <span className="text-[var(--color-accent)] font-semibold">zdron</span>: Zero Drawdown automated execution bot in Python.</p>
          <p>&gt; <span className="text-[var(--color-accent)] font-semibold">headless-MT5</span>: Headless MetaTrader 5 engine in MQL5 & Python IPC.</p>
          <p>&gt; <span className="text-[var(--color-accent)] font-semibold">frx-corelation</span>: Real-time currency pair correlation matrix with Telegram alerts.</p>
        </div>
      )
    }
    // 15. Biometrics
    else if (primary === 'biometrics') {
      result = (
        <div className="space-y-1.5 text-xs font-mono text-[var(--color-text-primary)]">
          <p className="text-sky-500 font-bold">🔬 Biometrics & Computer Vision Systems:</p>
          <p>&gt; <span className="text-[var(--color-accent)] font-semibold">Kalasnikavo</span>: Dual Biometric Recognition (Facial landmark geometry + fingerprint analysis).</p>
          <p>&gt; <span className="text-[var(--color-accent)] font-semibold">whole-db-facial-recognition</span>: High-speed 1:N facial search querying webcam frames against database.</p>
        </div>
      )
    }
    // 16. Help Catalog
    else if (primary === 'help') {
      result = (
        <div className="space-y-2.5 text-xs font-mono">
          <p className="text-[var(--color-accent)] font-bold">Available System Commands:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
            <div><span className="text-[var(--color-accent)] font-semibold">contact</span><span className="text-[var(--color-text-secondary)]"> - Direct launch mail client</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">whoami</span><span className="text-[var(--color-text-secondary)]"> - About Om Shrikhande</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">skills</span><span className="text-[var(--color-text-secondary)]"> - Full technical stack</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">projects</span><span className="text-[var(--color-text-secondary)]"> - Key production repositories</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">trading</span><span className="text-[var(--color-text-secondary)]"> - MT5 bots & FinTech models</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">biometrics</span><span className="text-[var(--color-text-secondary)]"> - Computer vision security</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">matrix</span><span className="text-[var(--color-text-secondary)]"> - Digital rain cyber effect</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">ping</span><span className="text-[var(--color-text-secondary)]"> - Cluster latency diagnostic</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">theme &lt;light|dark&gt;</span><span className="text-[var(--color-text-secondary)]"> - Toggle website theme</span></div>
            {/* <div><span className="text-[var(--color-accent)] font-semibold">cat resume</span><span className="text-[var(--color-text-secondary)]"> - View & download CV</span></div> */}
            <div><span className="text-[var(--color-accent)] font-semibold">quote</span><span className="text-[var(--color-text-secondary)]"> - Software engineering quote</span></div>
            <div><span className="text-[var(--color-accent)] font-semibold">clear</span><span className="text-[var(--color-text-secondary)]"> - Clear console buffer</span></div>
          </div>
        </div>
      )
    }
    // Empty command
    else if (!trimmed) {
      return
    }
    // Fallback Unrecognized
    else {
      result = (
        <p className="text-rose-500 text-xs font-mono">
          Command not recognized: "{trimmed}". Type <span className="text-[var(--color-accent)] font-semibold underline">help</span> for the manual, or try <span className="text-[var(--color-accent)] font-semibold">contact</span>.
        </p>
      )
    }

    setOutputs((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: trimmed,
        output: result,
        timestamp,
      },
    ])
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (input.trim()) {
        setHistory((prev) => [...prev, input])
        setHistoryIndex(-1)
      }
      executeCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(nextIndex)
        setInput(history[nextIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1
        if (nextIndex < history.length) {
          setHistoryIndex(nextIndex)
          setInput(history[nextIndex])
        } else {
          setHistoryIndex(-1)
          setInput('')
        }
      }
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20 relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-5xl">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
            INTERACTIVE LINUX SHELL &amp; SYSTEM CONSOLE
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--color-text-primary)] tracking-tight mb-2">
            Interactive UNIX Developer Terminal
          </h1>
          <p className="text-[var(--color-text-secondary)] text-xs sm:text-sm">
            Keyboard-driven system interface. Query repositories, trading models, MERN &amp; mobile architectures, trigger direct emails, or simulate cluster pings.
          </p>
        </div>

        {/* macOS Terminal Window Chrome */}
        <div className="rounded-2xl overflow-hidden border border-[var(--color-surface-border)] bg-[var(--color-code-bg)] shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
          {/* Title Bar */}
          <div className="px-4 py-3 bg-[var(--color-charcoal)] border-b border-[var(--color-surface-border)] flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ef4444] inline-block border border-red-500/30" />
              <span className="w-3 h-3 rounded-full bg-[#eab308] inline-block border border-yellow-500/30" />
              <span className="w-3 h-3 rounded-full bg-[#10b981] inline-block border border-emerald-500/30" />
            </div>
            <div className="text-xs font-mono text-[var(--color-text-secondary)] flex items-center gap-2">
              <TerminalIcon size={13} className="text-[var(--color-accent)]" />
              <span>om-shrikhande :: ~/portfolio (zsh)</span>
            </div>
            <div className="w-12 text-right">
              <span className="text-[10px] font-mono text-emerald-500 font-semibold">● live</span>
            </div>
          </div>

          {/* Console Body - Internal Scroll Isolated From Browser Window */}
          <div
            ref={consoleBodyRef}
            className="p-4 sm:p-6 min-h-[460px] max-h-[620px] overflow-y-auto font-mono text-xs sm:text-sm space-y-4"
            onClick={() => inputRef.current?.focus()}
          >
            {outputs.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[var(--color-accent)] font-bold">om@portfolio</span>
                  <span className="text-[var(--color-text-muted)]">:</span>
                  <span className="text-[var(--color-text-secondary)]">~</span>
                  <span className="text-[var(--color-text-muted)]">$</span>
                  <span className="text-[var(--color-text-primary)] font-semibold">{item.command}</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] ml-auto">{item.timestamp}</span>
                </div>
                <div className="pl-4 border-l border-[var(--color-surface-border)] py-1">{item.output}</div>
              </div>
            ))}

            {/* Active Command Input Line */}
            <div className="flex items-center gap-2 pt-2">
              <span className="text-[var(--color-accent)] font-bold">om@portfolio</span>
              <span className="text-[var(--color-text-muted)]">:</span>
              <span className="text-[var(--color-text-secondary)]">~</span>
              <span className="text-[var(--color-text-muted)]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-[var(--color-text-primary)] font-mono text-xs sm:text-sm focus:outline-none caret-[var(--color-accent)]"
                autoFocus
                spellCheck={false}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}