'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Layers, Zap, FlaskConical, Eye } from 'lucide-react'

const projects = [
  {
    icon: Zap,
    title: 'Test Data Management (TDM)',
    company: 'Capital One',
    description:
      'Enterprise-grade tool enabling one-click generation of millions of test records with automated test execution workflows. Built custom scheduling, DynamoDB storage, and a React UI dashboard for test operations teams.',
    tags: ['Golang', 'React', 'DynamoDB', 'AWS Lambda', 'Jenkins'],
    color: '#8b5cf6',
    gradient: 'from-purple-600/20 to-violet-600/5',
  },
  {
    icon: Eye,
    title: 'End-to-End Tracing System',
    company: 'Capital One',
    description:
      'Distributed tracing platform that tracks application flow across microservices for root cause analysis and debugging. Used Kafka and AWS EventBridge to capture service interactions in real time, surfaced through a React UI.',
    tags: ['Golang', 'React', 'Kafka', 'EventBridge', 'Microservices'],
    color: '#06b6d4',
    gradient: 'from-cyan-600/20 to-teal-600/5',
  },
  {
    icon: FlaskConical,
    title: 'Gherkin Scenario Builder',
    company: 'Capital One',
    description:
      'BDD-driven test platform allowing users to dynamically define, execute, and track test scenarios via a React UI. Implemented scheduled nightly test runs, auto-updating results in DynamoDB, and a Golang BDD (Godog) backend.',
    tags: ['Golang', 'Godog', 'React', 'DynamoDB', 'BDD'],
    color: '#10b981',
    gradient: 'from-emerald-600/20 to-green-600/5',
  },
  {
    icon: Layers,
    title: 'Cloud Security Platform',
    company: 'Elysium Analytics',
    description:
      'Scalable backend observability and security platform built in Go supporting real-time anomaly detection. Integrated gRPC microservices, Kafka streams, MQTT IoT device communication, and SonarQube-based code quality gates.',
    tags: ['Golang', 'gRPC', 'Kafka', 'MQTT', 'Kubernetes', 'SonarQube'],
    color: '#f59e0b',
    gradient: 'from-amber-600/20 to-orange-600/5',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-pink-600/8 animate-blob-delayed" style={{ top: '5%', left: '-15%' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-purple-500 font-mono text-sm">04.</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100">Featured Work</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 to-transparent ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className={`glass-card rounded-2xl p-7 bg-gradient-to-br ${project.gradient} relative overflow-hidden group`}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}10, transparent 70%)` }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}
                    >
                      <Icon size={22} style={{ color: project.color }} />
                    </div>
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full"
                      style={{
                        background: `${project.color}10`,
                        color: project.color,
                        border: `1px solid ${project.color}25`,
                      }}
                    >
                      {project.company}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 mb-3">{project.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg"
                        style={{
                          background: `${project.color}10`,
                          color: `${project.color}`,
                          border: `1px solid ${project.color}20`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
