'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react'

const roles = ['Golang Developer', 'Backend Engineer', 'Cloud Architect', 'Microservices Expert']

function useTypewriter(words: string[]) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex]
    let timeout: NodeJS.Timeout

    if (!deleting && charIndex < word.length) {
      timeout = setTimeout(() => {
        setText(word.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)
      }, 90)
    } else if (!deleting && charIndex === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(word.slice(0, charIndex - 1))
        setCharIndex(c => c - 1)
      }, 45)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setWordIndex(i => (i + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, wordIndex, words])

  return text
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const role = useTypewriter(roles)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animFrame: number
    const particles: Array<{
      x: number; y: number; vx: number; vy: number; size: number; opacity: number; speed: number
    }> = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.5 + 0.2,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(167, 139, 250, ${p.opacity})`
        ctx.fill()
      })

      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animFrame = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div
        className="orb w-[600px] h-[600px] bg-purple-600/20 animate-blob"
        style={{ top: '10%', left: '-10%' }}
      />
      <div
        className="orb w-[500px] h-[500px] bg-pink-600/15 animate-blob-delayed"
        style={{ bottom: '5%', right: '-5%' }}
      />
      <div
        className="orb w-[300px] h-[300px] bg-violet-500/20 animate-glow-pulse"
        style={{ top: '40%', left: '60%' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(3,3,8,0.3)] to-[#030308] z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-24 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500" />
            <span className="text-purple-400 text-sm font-mono font-medium tracking-widest uppercase">
              Available for opportunities
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500" />
          </motion.div>

          <motion.div variants={itemVariants}>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none">
              <span className="block text-slate-100">Uday Teja</span>
              <span className="block gradient-text mt-2">Potluri</span>
            </h1>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 text-2xl md:text-3xl font-semibold text-slate-300 h-10"
          >
            <span className="text-purple-400 font-mono text-xl">{'<'}</span>
            <span className="min-w-[280px] text-left">
              {role}
              <span className="inline-block w-0.5 h-7 bg-purple-400 ml-1 animate-pulse align-middle" />
            </span>
            <span className="text-purple-400 font-mono text-xl">{'/>'}</span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-slate-400 text-lg leading-relaxed"
          >
            Proficient Golang developer with <span className="text-purple-300 font-semibold">3+ years</span> of
            experience building scalable backend microservices at{' '}
            <span className="text-purple-300 font-semibold">Capital One</span>. Specializing in cloud-native
            architecture, AWS, Kubernetes, and full-stack development.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white font-semibold text-sm hover:from-purple-500 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-purple-900/40"
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-xl border border-purple-500/40 text-purple-300 font-semibold text-sm hover:bg-purple-500/10 hover:border-purple-400 transition-all duration-300"
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center gap-5 mt-4">
            {[
              { href: 'https://github.com/udaypotluri', icon: Github, label: 'GitHub' },
              { href: 'https://linkedin.com/in/uday-teja-potluri', icon: Linkedin, label: 'LinkedIn' },
              { href: 'mailto:udaytejapotluri1@gmail.com', icon: Mail, label: 'Email' },
              { href: 'tel:+17799103500', icon: Phone, label: 'Phone' },
            ].map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-400/50 transition-colors duration-200"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  )
}
