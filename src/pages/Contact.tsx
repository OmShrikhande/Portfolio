import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle, Github, Linkedin, Clock, ArrowRight, ShieldCheck } from 'lucide-react'
import GlassCard from '@components/GlassCard'
import { usePageSEO } from '@hooks/usePageSEO'

export default function Contact() {
  usePageSEO({
    title: 'Hire the Best Developer in Nagpur & Vidarbha | Om Shrikhande',
    description:
      'Contact Om Shrikhande for portfolio & business website making, cross-platform mobile apps (React Native, Flutter, iOS), custom personal software, and managing existing projects in Nagpur, Maharashtra.',
    canonicalUrl: 'https://omshrikhande.work.gd/contact',
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setIsSubmitted(false), 6000)
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="min-h-screen pt-24 pb-20 relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-widest font-mono text-[var(--color-accent)] font-semibold block mb-2">
            CONSULTING, BUSINESS WEBSITES &amp; CUSTOM SOFTWARE · NAGPUR &amp; GLOBAL
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-[var(--color-text-primary)] tracking-tight mb-3">
            Hire the Best Developer in Nagpur &amp; Vidarbha
          </h1>
          <p className="text-[var(--color-text-secondary)] text-sm sm:text-base leading-relaxed">
            Need a high-converting portfolio or business website, cross-platform mobile app (React Native, Flutter, iOS),
            custom personal software, or senior engineering to manage and optimize your existing project? Let's connect.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Meta */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard variant="elevated" className="p-7 space-y-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)] tracking-tight">Available For</h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span>Portfolio &amp; High-Converting Business Website Making</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span>Mobile App Development (React Native, Flutter, Dart, iOS)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span>Managing, Bug-Fixing &amp; Modernizing Existing Projects</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span>Full-Stack MERN, Next.js &amp; Linux Cloud Systems</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span>Custom Personal Software, Trading Bots &amp; Biometrics</span>
                </li>
              </ul>

              <div className="pt-5 border-t border-[var(--color-surface-border)] space-y-3.5 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[var(--color-accent)]" />
                  <a
                    href="mailto:omshrikhande@gmail.com"
                    className="hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    omshrikhande@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[var(--color-accent)]" />
                  <a
                    href="https://linkedin.com/in/om-shrikhande-37108926a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    linkedin.com/in/om-shrikhande-37108926a
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[var(--color-accent)]" />
                  <a
                    href="https://github.com/OmShrikhande"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    github.com/OmShrikhande
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[var(--color-accent)]" />
                  <span>Nagpur, Maharashtra, India</span>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--color-surface-border)] flex items-center gap-2 text-xs text-[var(--color-text-muted)] font-mono">
                <Clock className="w-3.5 h-3.5 text-emerald-500" />
                <span>Response window: Typically within 24 hours</span>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <GlassCard variant="elevated" className="p-7 sm:p-9">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 mx-auto flex items-center justify-center">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">Message Transmitted</h3>
                  <p className="text-[var(--color-text-secondary)] text-sm max-w-md mx-auto">
                    Thank you for reaching out. Your communication has been recorded and I will respond to your address shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                        placeholder="Om Shrikhande"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      placeholder="Project Inquiry / Engineering Role"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--color-code-bg)] border border-[var(--color-surface-border)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-none"
                      placeholder="Share details about your project timeline, requirements, or vision..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-white font-semibold text-sm transition-all shadow-[0_0_20px_var(--color-accent-glow)] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Transmitting...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
