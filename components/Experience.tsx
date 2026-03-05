'use client'

import { motion } from 'framer-motion'

const jobs = [
  {
    company: 'Capital One',
    role: 'Golang Developer',
    location: 'Plano, TX',
    period: 'July 2024 – Present',
    current: true,
    color: '#8b5cf6',
    highlights: [
      'Developed and maintained backend microservices using Golang with REST APIs, handling financial pre-approval workflows at scale.',
      'Built React/TypeScript/Redux frontend dashboards including an end-to-end tracing system that visualizes service interactions across microservices in real time via Kafka and AWS EventBridge.',
      'Created a Gherkin Scenario Builder with BDD (Godog) enabling dynamic test scenario definition, scheduled daily execution, and auto-updating DynamoDB results.',
      'Developed Test Data Management (TDM) workflows enabling one-click generation of millions of test records with automated execution.',
      'Designed multi-region AWS deployments for high availability using DynamoDB, Lambda, S3, API Gateway, and CloudFormation.',
      'Integrated New Relic, Splunk, CloudWatch, and ELK Stack for centralized monitoring, alerting, and observability.',
      'Implemented Capital One\'s "One Pipeline" CI/CD framework with automated rollbacks, security scans, and compliance checks.',
    ],
    tags: ['Golang', 'React', 'AWS', 'Kafka', 'DynamoDB', 'Kubernetes', 'Jenkins', 'gRPC'],
  },
  {
    company: 'Elysium Analytics',
    role: 'Golang Developer',
    location: 'Santa Clara, CA',
    period: 'Feb 2024 – July 2024',
    current: false,
    color: '#06b6d4',
    highlights: [
      'Designed and developed scalable backend services in Go to support cloud security and observability solutions.',
      'Implemented gRPC and RESTful microservices with Gorilla MUX, applied Goroutines, channels, and Singleton/Interface design patterns.',
      'Built Golang services with go-routines to produce and consume Kafka topics for real-time user record updates.',
      'Configured MQTT brokers with publish/subscribe patterns for IoT device communication with retained message support.',
      'Integrated SonarQube for automated static code analysis and ensured code quality through continuous inspection.',
      'Leveraged Kubernetes and Docker for CI/CD runtime environments and integrated Amazon Connect with AWS Lambda and DynamoDB.',
    ],
    tags: ['Golang', 'gRPC', 'Kafka', 'MQTT', 'Docker', 'Kubernetes', 'AWS', 'Redis'],
  },
  {
    company: 'WestPac Banking Corporation',
    role: 'Java / Golang Testing Developer',
    location: 'Mysore, India (via Infosys Ltd)',
    period: 'Nov 2020 – Dec 2021',
    current: false,
    color: '#10b981',
    highlights: [
      'Developed and maintained test automation frameworks for backend banking applications validating RESTful APIs built with Spring Boot and Golang.',
      'Contributed to successful migration of legacy Java applications to Golang with robust unit and integration test coverage.',
      'Implemented CI/CD pipelines with Jenkins integrating automated tests using Java, Selenium, and shell scripts.',
      'Used Apache Kafka to simulate and test streaming scenarios including user activity logging and transaction processing.',
      'Built test data generators and harnesses to validate payment flows, PIN pad integrations, and customer data processing.',
      'Participated in performance and load testing of payment APIs simulating high-volume transaction loads.',
    ],
    tags: ['Java', 'Golang', 'Selenium', 'Kafka', 'Jenkins', 'Spring Boot', 'AWS', 'MySQL'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="orb w-[450px] h-[450px] bg-purple-700/10 animate-float" style={{ top: '15%', right: '-12%' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-purple-500 font-mono text-sm">03.</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-100">Experience</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 to-transparent ml-4" />
        </motion.div>

        <div className="relative">
          <div className="hidden md:block timeline-line" />

          <div className="space-y-16">
            {jobs.map((job, index) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`relative md:grid md:grid-cols-2 md:gap-12 items-start ${
                  index % 2 === 1 ? 'md:[direction:rtl]' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'md:[direction:ltr]' : ''}`}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.25 }}
                    className="glass-card rounded-2xl p-7 relative overflow-hidden"
                    style={{
                      boxShadow: `0 0 40px ${job.color}15`,
                    }}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg, ${job.color}, transparent)` }}
                    />

                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div>
                        <h3 className="text-xl font-bold text-slate-100">{job.role}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-semibold text-sm" style={{ color: job.color }}>
                            {job.company}
                          </span>
                          <span className="text-slate-600">·</span>
                          <span className="text-slate-500 text-sm">{job.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-xs font-mono text-slate-500 whitespace-nowrap">{job.period}</span>
                        {job.current && (
                          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {job.highlights.map((h, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="flex gap-3 text-slate-400 text-sm leading-relaxed"
                        >
                          <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full" style={{ background: job.color }} />
                          {h}
                        </motion.li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {job.tags.map(tag => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2.5 py-1 rounded-lg"
                          style={{
                            background: `${job.color}15`,
                            color: job.color,
                            border: `1px solid ${job.color}30`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div className="hidden md:flex items-start pt-8 justify-center relative">
                  <div
                    className="w-5 h-5 rounded-full border-2 z-10 shadow-lg"
                    style={{
                      background: job.color,
                      borderColor: job.color,
                      boxShadow: `0 0 16px ${job.color}60`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
