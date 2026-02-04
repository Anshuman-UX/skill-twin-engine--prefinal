'use client'

import { motion } from 'framer-motion'
import { BookOpen, TrendingUp } from 'lucide-react'

const sdgs = [
  {
    number: 4,
    title: 'Quality Education',
    icon: BookOpen,
    color: 'bg-red-500',
    description:
      'Ensuring inclusive and equitable quality education and promoting lifelong learning opportunities.',
    alignment:
      'Skill-Twin bridges the gap between academic education and real-world skills, enhancing the quality and relevance of education.',
  },
  {
    number: 8,
    title: 'Decent Work & Economic Growth',
    icon: TrendingUp,
    color: 'bg-rose-600',
    description:
      'Promoting sustained, inclusive economic growth, full and productive employment.',
    alignment:
      'By improving graduate employability, we contribute to reducing youth unemployment and supporting economic participation.',
  },
]

export function SDGSection() {
  return (
    <section id="sdg" className="relative bg-secondary/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">
              UN
            </span>
            <span>SDG Alignment</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Contributing to global goals
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Skill-Twin Engine directly supports the United Nations Sustainable
            Development Goals for education and economic growth.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {sdgs.map((sdg, index) => (
            <motion.div
              key={sdg.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="flex items-center gap-4 border-b border-border p-6">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${sdg.color}`}
                >
                  <span className="text-xl font-bold text-white">
                    {sdg.number}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    SDG {sdg.number}
                  </p>
                  <h3 className="text-xl font-semibold">{sdg.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground">{sdg.description}</p>
                <div className="mt-4 rounded-lg bg-secondary/50 p-4">
                  <p className="text-sm font-medium">Our Contribution</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {sdg.alignment}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
