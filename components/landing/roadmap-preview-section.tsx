'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Circle, Lock, ChevronRight } from 'lucide-react'

const roadmapNodes = [
  {
    level: 'Beginner',
    color: 'bg-emerald-500',
    skills: [
      { name: 'HTML & CSS Fundamentals', completed: true },
      { name: 'JavaScript Basics', completed: true },
      { name: 'Git Version Control', completed: true },
    ],
  },
  {
    level: 'Intermediate',
    color: 'bg-blue-500',
    skills: [
      { name: 'React.js Fundamentals', completed: true },
      { name: 'Node.js & Express', completed: false },
      { name: 'RESTful API Design', completed: false },
    ],
  },
  {
    level: 'Advanced',
    color: 'bg-amber-500',
    skills: [
      { name: 'System Design Basics', completed: false },
      { name: 'Docker & Containers', completed: false },
      { name: 'CI/CD Pipelines', completed: false },
    ],
  },
  {
    level: 'Industry-Ready',
    color: 'bg-rose-500',
    skills: [
      { name: 'Cloud Architecture (AWS)', locked: true },
      { name: 'Microservices', locked: true },
      { name: 'Production Deployment', locked: true },
    ],
  },
]

export function RoadmapPreviewSection() {
  return (
    <section id="roadmap" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
            <ChevronRight className="h-3.5 w-3.5" />
            <span>Roadmap Preview</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Your personalized skill tree
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Visualize your learning journey with an interactive skill tree that
            adapts to your progress and goals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mt-16"
        >
          {/* Vertical connection line */}
          <div className="absolute left-6 top-0 hidden h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2 lg:block" />

          <div className="space-y-8">
            {roadmapNodes.map((node, nodeIndex) => (
              <motion.div
                key={node.level}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: nodeIndex * 0.15 }}
                className="relative"
              >
                {/* Level indicator */}
                <div className="mb-4 flex items-center gap-4 lg:justify-center">
                  <div
                    className={`h-3 w-3 rounded-full ${node.color} ring-4 ring-background`}
                  />
                  <Badge
                    variant="outline"
                    className="text-xs font-medium uppercase tracking-wider"
                  >
                    {node.level}
                  </Badge>
                </div>

                {/* Skills grid */}
                <div className="grid gap-3 md:grid-cols-3 lg:mx-auto lg:max-w-4xl">
                  {node.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ scale: 1.02 }}
                      className={`group relative overflow-hidden rounded-xl border bg-card p-4 transition-all ${
                        skill.locked
                          ? 'border-border/50 opacity-60'
                          : skill.completed
                            ? 'border-accent/50 bg-accent/5'
                            : 'border-border hover:border-accent/30'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {skill.locked ? (
                          <Lock className="h-5 w-5 shrink-0 text-muted-foreground" />
                        ) : skill.completed ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />
                        )}
                        <div>
                          <p
                            className={`font-medium ${
                              skill.locked ? 'text-muted-foreground' : ''
                            }`}
                          >
                            {skill.name}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Example role badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Sample roadmap for role:{' '}
            <span className="font-medium text-foreground">
              Full Stack Developer
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
