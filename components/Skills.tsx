'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const categories = [
  {
    id: 'golang',
    label: 'Golang',
    color: 'from-cyan-500 to-teal-500',
    glow: 'rgba(6,182,212,0.15)',
    skills: [
      'Goroutines & Channels', 'gRPC', 'Gorilla Mux', 'Gin Framework',
      'ORM GORM', 'Gokit', 'Go-hystrix', 'BDD / Godog',
      'GoDoc', 'ginkgo', 'Cobra / Viper', 'pprof Profiling',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    color: 'from-orange-500 to-amber-500',
    glow: 'rgba(249,115,22,0.15)',
    skills: [
      'AWS (EC2, Lambda, S3)', 'DynamoDB', 'API Gateway', 'CloudFormation',
      'EventBridge', 'Step Functions', 'Docker', 'Kubernetes (EKS)',
      'Jenkins / Bogie Files', 'GitHub Actions', 'Terraform', 'CI/CD Pipelines',
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: 'from-purple-500 to-violet-500',
    glow: 'rgba(139,92,246,0.15)',
    skills: [
      'Microservices', 'REST APIs', 'Apache Kafka', 'Redis',
      'Event-Driven Architecture', 'Worker Pools', 'Distributed Systems',
      'Authentication (JWT / OAuth2)', 'Rate Limiting', 'MQTT',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    color: 'from-blue-500 to-indigo-500',
    glow: 'rgba(59,130,246,0.15)',
    skills: [
      'React', 'TypeScript', 'Redux', 'React Query',
      'HTML5 / CSS3', 'JavaScript (ES6+)', 'SASS', 'Bootstrap',
      'Angular', 'Lazy Loading', 'Code Splitting',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    color: 'from-green-500 to-emerald-500',
    glow: 'rgba(16,185,129,0.15)',
    skills: [
      'DynamoDB', 'MongoDB', 'PostgreSQL', 'MySQL',
      'Cassandra', 'Couchbase', 'CouchDB', 'Oracle PL/SQL',
      'Redis', 'Elasticsearch',
    ],
  },
  {
    id: 'monitoring',
    label: 'Observability',
    color: 'from-pink-500 to-rose-500',
    glow: 'rgba(236,72,153,0.15)',
    skills: [
      'New Relic', 'Splunk', 'CloudWatch', 'ELK Stack',
      'Distributed Tracing', 'pprof', 'SonarQube', 'Swagger / OpenAPI',
    ],
  },
]

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('golang')
  const active = categories.find(c => c.id === activeCategory)!

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="orb w-[400px] h-[400px] bg-violet-600/10 animate-float-slow" style={{ bottom: '10%', left: '-10%' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-purple-500 font-mono text-sm">02.</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100">Tech Stack</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 to-transparent ml-4" />
        </motion.div>

        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                  : 'glass text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-3xl p-8 relative overflow-hidden"
          style={{ boxShadow: `0 0 60px ${active.glow}` }}
        >
          <div
            className="absolute inset-0 opacity-5 rounded-3xl"
            style={{ background: `radial-gradient(circle at 30% 50%, ${active.glow.replace('0.15', '1')}, transparent 70%)` }}
          />

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {active.skills.map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="glass rounded-xl px-4 py-3 text-center cursor-default group transition-all duration-200 hover:border-purple-400/40"
              >
                <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">
                  {skill}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 glass-card rounded-2xl p-6"
        >
          <p className="text-xs text-purple-400 font-mono uppercase tracking-widest mb-4">Also proficient in</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Python', 'Java', 'C#', 'Spring Boot', 'Selenium', 'JIRA', 'Agile / Scrum',
              'Git / GitHub / Bitbucket', 'Postman / Insomnia', 'Eclipse / IntelliJ', 'Linux / UNIX',
            ].map(skill => (
              <span key={skill} className="skill-badge">{skill}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
