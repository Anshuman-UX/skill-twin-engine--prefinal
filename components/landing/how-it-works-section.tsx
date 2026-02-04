'use client'

import { motion } from 'framer-motion'
import { FileSearch, Github, BarChart3, Route, Target, Zap, Type as type, LucideIcon } from 'lucide-react'

interface Step {
  icon: LucideIcon
  step: number
  title: string
  description: string
}

const steps: Step[] = [
  {
    icon: FileSearch,
    step: 1,
    title: 'Job Market Analysis',
    description:
      'We scrape live job descriptions from platforms like LinkedIn and Naukri for your target roles.',
  },
  {
    icon: Github,
    step: 2,
    title: 'Portfolio Scan',
    description:
      'Connect your GitHub to analyze your projects, tech stack, and code quality.',
  },
  {
    icon: BarChart3,
    step: 3,
    title: 'Curriculum Mapping',
    description:
      'Compare your university syllabus and CGPA against industry requirements.',
  },
  {
    icon: Target,
    step: 4,
    title: 'Gap Detection',
    description:
      'AI identifies specific micro-skills you are missing for your dream role.',
  },
  {
    icon: Route,
    step: 5,
    title: 'Roadmap Generation',
    description:
      'Get a personalized bridge course with prioritized learning paths.',
  },
  {
    icon: Zap,
    step: 6,
    title: 'Progress Tracking',
    description:
      'Track your skill acquisition and watch your employability score rise.',
  },
]

function StepCard({ step, index }: { step: Step; index: number }) {
  const Icon = step.icon
  const isLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="group relative"
    >
      <div
        className={`flex items-start gap-5 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} lg:gap-8`}
      >
        {/* Icon Container */}
        <div className="relative shrink-0">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 group-hover:border-accent/50 group-hover:shadow-md group-hover:shadow-accent/5">
            <Icon className="h-6 w-6 text-muted-foreground transition-colors duration-300 group-hover:text-accent" />
          </div>
        </div>

        {/* Content */}
        <div
          className={`flex-1 ${isLeft ? 'lg:text-left' : 'lg:text-right'} pt-1`}
        >
          <div
            className={`flex items-center gap-3 ${isLeft ? '' : 'lg:flex-row-reverse'}`}
          >
            <h3 className="text-lg font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent">
              {step.title}
            </h3>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-accent/10 px-2 text-xs font-semibold text-accent">
              {step.step}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {step.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-secondary/30 py-24 md:py-32"
    >
      {/* Subtle background pattern */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--accent)_0%,transparent_70%)] opacity-[0.03]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground">
            <Zap className="h-3.5 w-3.5" />
            <span>How It Works</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            From gap analysis to roadmap
            <br />
            <span className="text-accent">in minutes</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground md:text-lg">
            Our AI-powered engine analyzes multiple data points to create a
            personalized learning path tailored to your career goals.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="relative mt-20">
          {/* Center timeline for desktop */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 lg:block">
            <div className="h-full w-full bg-gradient-to-b from-transparent via-border to-transparent" />
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-16">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className={index % 2 === 1 ? 'lg:col-start-2' : 'lg:col-start-1'}
              >
                <StepCard step={step} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
