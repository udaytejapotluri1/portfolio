import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Uday Teja Potluri — Golang Developer',
  description: 'Proficient Golang Developer with 3+ years of experience specializing in backend microservices, cloud infrastructure, and full-stack development.',
  keywords: ['Golang', 'Backend', 'Cloud', 'AWS', 'Kubernetes', 'Microservices', 'React'],
  authors: [{ name: 'Uday Teja Potluri' }],
  openGraph: {
    title: 'Uday Teja Potluri — Golang Developer',
    description: 'Backend Engineer specializing in Golang microservices, AWS, and Kubernetes.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}
