'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Briefcase, Code2, Globe } from 'lucide-react'

const stats = [
  { value: '3+', label: 'Years Experience', icon: Briefcase },
  { value: '10+', label: 'Technologies Mastered', icon: Code2 },
  { value: '3', label: 'Companies', icon: Globe },
  { value: 'M.S.', label: 'Computer Science', icon: GraduationCap },
]

function StatCard({ value, label, icon: Icon, index }: {
  value: string; label: string; icon: typeof Briefcase; index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-card rounded-2xl p-6 flex flex-col items-center text-center gap-3"
    >
      <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
        <Icon size={22} className="text-purple-400" />
      </div>
      <span className="text-3xl font-black gradient-text">{value}</span>
      <span className="text-slate-400 text-sm font-medium">{label}</span>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-purple-700/10 animate-blob" style={{ top: '20%', right: '-15%' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-purple-500 font-mono text-sm">01.</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100">About Me</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 to-transparent ml-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            {[
              `I'm a passionate Golang developer with over 3 years of hands-on experience building production-scale backend
              systems. Currently at Capital One in Plano, TX, I architect and maintain microservices that power financial
              applications used by millions of customers.`,
              `My expertise spans the full backend spectrum — from designing efficient DynamoDB schemas and Kafka event
              streams to building CI/CD pipelines and Kubernetes deployments. I thrive in cloud-native environments and
              love solving complex distributed systems problems.`,
              `Beyond the backend, I build responsive React frontends with TypeScript, integrate observability with Splunk
              and New Relic, and champion test-driven development through BDD frameworks like Godog. I hold an M.S. in
              Computer Science from Northern Illinois University.`,
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="text-slate-400 text-base leading-relaxed"
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="pt-2"
            >
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-purple-400 font-mono uppercase tracking-widest mb-3">Education</p>
                <div className="space-y-3">
                  <div>
                    <p className="text-slate-200 font-semibold text-sm">M.S. Computer Science</p>
                    <p className="text-slate-500 text-xs mt-0.5">Northern Illinois University · 2022 – 2023</p>
                  </div>
                  <div className="h-px bg-purple-500/10" />
                  <div>
                    <p className="text-slate-200 font-semibold text-sm">B.Tech</p>
                    <p className="text-slate-500 text-xs mt-0.5">K L University · 2016 – 2020</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
