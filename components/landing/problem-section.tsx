'use client'

import React from "react"

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import {
  AlertTriangle,
  GraduationCap,
  Briefcase,
  TrendingDown,
  BookOpen,
  Cloud,
  GitBranch,
  Server,
  TestTube,
  Code2,
  Layers,
  Shield,
} from 'lucide-react'

const problems = [
  {
    icon: GraduationCap,
    title: 'Outdated Curriculum',
    description:
      'University syllabi often lag 3-5 years behind current industry practices and technologies.',
  },
  {
    icon: Briefcase,
    title: 'Skill Mismatch',
    description:
      'Graduates possess theoretical knowledge but lack practical, job-ready skills employers demand.',
  },
  {
    icon: TrendingDown,
    title: 'Low Employability',
    description:
      'Despite high GPAs, graduates struggle to meet basic job requirements in their chosen fields.',
  },
]

const universitySkills = [
  { icon: BookOpen, name: 'Data Structures & Algorithms' },
  { icon: Code2, name: 'Object-Oriented Programming' },
  { icon: Layers, name: 'Database Management' },
  { icon: Server, name: 'Software Engineering Basics' },
]

const industrySkills = [
  { icon: Cloud, name: 'Cloud Architecture (AWS/Azure/GCP)' },
  { icon: GitBranch, name: 'CI/CD & DevOps Practices' },
  { icon: Shield, name: 'System Design & Scalability' },
  { icon: TestTube, name: 'Production-Grade Code & Testing' },
]

function SkillItem({
  skill,
  index,
  isIndustry,
}: {
  skill: { icon: React.ComponentType<{ className?: string }>; name: string }
  index: number
  isIndustry: boolean
}) {
  const Icon = skill.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: isIndustry ? 20 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
      className={`group flex items-center gap-4 rounded-xl border px-5 py-4 transition-all duration-300 ${
        isIndustry
          ? 'border-accent/20 bg-accent/5 hover:border-accent/40 hover:bg-accent/10'
          : 'border-border bg-card hover:border-muted-foreground/30 hover:bg-secondary/80'
      }`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
          isIndustry
            ? 'bg-accent/10 text-accent group-hover:bg-accent/20'
            : 'bg-secondary text-muted-foreground group-hover:bg-muted'
        }`}
      >
        <Icon className="h-4 w-4" />
      </div>
      <span
        className={`text-sm font-medium ${isIndustry ? 'text-foreground' : 'text-muted-foreground'}`}
      >
        {skill.name}
      </span>
    </motion.div>
  )
}

export function ProblemSection() {
  return (
    <section id="problem" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-destructive/30 bg-destructive/10 px-4 py-1.5 text-sm text-destructive">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>The Problem</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            The &quot;Degree Factory&quot; Syndrome
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground md:text-lg">
            Students graduate with high grades but low employability because
            university curriculum lags behind rapidly evolving industry trends.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary transition-colors duration-300 group-hover:bg-accent/10">
                <problem.icon className="h-5 w-5 text-muted-foreground transition-colors duration-300 group-hover:text-accent" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Visual Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div className="grid lg:grid-cols-2">
            {/* University Side */}
            <div className="border-b border-border p-8 lg:border-b-0 lg:border-r">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">What Universities Teach</h3>
                  <p className="text-xs text-muted-foreground">
                    Traditional curriculum focus
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {universitySkills.map((skill, i) => (
                  <SkillItem
                    key={skill.name}
                    skill={skill}
                    index={i}
                    isIndustry={false}
                  />
                ))}
              </div>
            </div>

            {/* Industry Side */}
            <div className="p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <Briefcase className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">What Industry Demands</h3>
                  <p className="text-xs text-muted-foreground">
                    Modern workplace requirements
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {industrySkills.map((skill, i) => (
                  <SkillItem
                    key={skill.name}
                    skill={skill}
                    index={i}
                    isIndustry={true}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
