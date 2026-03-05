'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, Send, MapPin } from 'lucide-react'
import { useState } from 'react'

const links = [
  {
    icon: Mail,
    label: 'Email',
    value: 'udaytejapotluri1@gmail.com',
    href: 'mailto:udaytejapotluri1@gmail.com',
    color: '#8b5cf6',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '(779) 910-3500',
    href: 'tel:+17799103500',
    color: '#06b6d4',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/udaypotluri',
    href: 'https://github.com/udaypotluri',
    color: '#e2e8f0',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/uday-teja-potluri',
    href: 'https://linkedin.com/in/uday-teja-potluri',
    color: '#0ea5e9',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Plano, TX',
    href: '#',
    color: '#10b981',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, email, message } = form
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)
    window.location.href = `mailto:udaytejapotluri1@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="orb w-[600px] h-[600px] bg-purple-700/10 animate-blob" style={{ bottom: '-20%', right: '-10%' }} />
      <div className="orb w-[400px] h-[400px] bg-pink-600/8 animate-float-delayed" style={{ top: '10%', left: '-10%' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-purple-500 font-mono text-sm">05.</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100">Get In Touch</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 to-transparent ml-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-slate-400 text-lg leading-relaxed mb-2">
                I'm currently open to new opportunities. Whether you have a role in mind,
                want to discuss a project, or just want to connect — my inbox is always open.
              </p>
              <p className="text-purple-400 font-medium">
                I'll get back to you within 24 hours.
              </p>
            </motion.div>

            <div className="space-y-3">
              {links.map(({ icon: Icon, label, value, href, color }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 p-4 glass-card rounded-xl group transition-all duration-200"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">{label}</p>
                    <p className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-8 space-y-5"
          >
            <div className="space-y-1">
              <label className="text-xs text-purple-400 font-mono uppercase tracking-widest">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500/60 focus:bg-purple-500/5 transition-all duration-200"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-purple-400 font-mono uppercase tracking-widest">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500/60 focus:bg-purple-500/5 transition-all duration-200"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-purple-400 font-mono uppercase tracking-widest">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about the opportunity or project..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500/60 focus:bg-purple-500/5 transition-all duration-200 resize-none"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(139,92,246,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:from-purple-500 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-purple-900/40"
            >
              {sent ? (
                <>Opening email client...</>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-24 border-t border-white/5 pt-10 text-center"
      >
        <p className="text-slate-600 text-sm font-mono">
          Designed & built by{' '}
          <span className="gradient-text-purple font-semibold">Uday Teja Potluri</span>
          {' '}· {new Date().getFullYear()}
        </p>
      </motion.div>
    </section>
  )
}
