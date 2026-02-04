'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  CheckCircle2,
  Circle,
  Lock,
  ChevronDown,
  ChevronUp,
  Clock,
  BookOpen,
  ExternalLink,
  Play,
  Target,
} from 'lucide-react'

interface Skill {
  id: string
  name: string
  description: string
  status: 'completed' | 'in-progress' | 'locked' | 'available'
  duration: string
  resources: { name: string; url: string; type: string }[]
  microSkills: string[]
}

interface RoadmapLevel {
  level: string
  color: string
  bgColor: string
  description: string
  skills: Skill[]
}

const roadmapData: RoadmapLevel[] = [
  {
    level: 'Beginner',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500',
    description: 'Foundational skills every developer needs',
    skills: [
      {
        id: 'html-css',
        name: 'HTML & CSS Fundamentals',
        description: 'Master the building blocks of the web',
        status: 'completed',
        duration: '2 weeks',
        resources: [
          { name: 'MDN Web Docs', url: '#', type: 'Documentation' },
          { name: 'freeCodeCamp', url: '#', type: 'Course' },
        ],
        microSkills: ['Semantic HTML', 'CSS Flexbox', 'CSS Grid', 'Responsive Design'],
      },
      {
        id: 'javascript',
        name: 'JavaScript Basics',
        description: 'Learn core JavaScript concepts and ES6+ features',
        status: 'completed',
        duration: '3 weeks',
        resources: [
          { name: 'JavaScript.info', url: '#', type: 'Tutorial' },
          { name: 'Eloquent JavaScript', url: '#', type: 'Book' },
        ],
        microSkills: ['Variables & Types', 'Functions', 'Arrays & Objects', 'Async/Await'],
      },
      {
        id: 'git',
        name: 'Git Version Control',
        description: 'Master version control with Git and GitHub',
        status: 'completed',
        duration: '1 week',
        resources: [
          { name: 'Git Documentation', url: '#', type: 'Documentation' },
          { name: 'GitHub Learning Lab', url: '#', type: 'Interactive' },
        ],
        microSkills: ['Commits', 'Branching', 'Merging', 'Pull Requests'],
      },
    ],
  },
  {
    level: 'Intermediate',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
    description: 'Framework and backend development skills',
    skills: [
      {
        id: 'react',
        name: 'React.js Fundamentals',
        description: 'Build modern user interfaces with React',
        status: 'completed',
        duration: '4 weeks',
        resources: [
          { name: 'React Documentation', url: '#', type: 'Documentation' },
          { name: 'React Course', url: '#', type: 'Course' },
        ],
        microSkills: ['Components', 'Hooks', 'State Management', 'React Router'],
      },
      {
        id: 'nodejs',
        name: 'Node.js & Express',
        description: 'Server-side JavaScript development',
        status: 'in-progress',
        duration: '3 weeks',
        resources: [
          { name: 'Node.js Docs', url: '#', type: 'Documentation' },
          { name: 'Express.js Guide', url: '#', type: 'Tutorial' },
        ],
        microSkills: ['HTTP Servers', 'Middleware', 'REST APIs', 'Error Handling'],
      },
      {
        id: 'databases',
        name: 'Database Design & SQL',
        description: 'Relational and NoSQL database fundamentals',
        status: 'available',
        duration: '2 weeks',
        resources: [
          { name: 'PostgreSQL Tutorial', url: '#', type: 'Tutorial' },
          { name: 'MongoDB University', url: '#', type: 'Course' },
        ],
        microSkills: ['SQL Queries', 'Schema Design', 'Indexing', 'ORM/ODM'],
      },
    ],
  },
  {
    level: 'Advanced',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500',
    description: 'Production-ready development practices',
    skills: [
      {
        id: 'docker',
        name: 'Docker & Containerization',
        description: 'Package applications in containers',
        status: 'available',
        duration: '2 weeks',
        resources: [
          { name: 'Docker Docs', url: '#', type: 'Documentation' },
          { name: 'Docker for Developers', url: '#', type: 'Course' },
        ],
        microSkills: ['Dockerfiles', 'Docker Compose', 'Images', 'Volumes'],
      },
      {
        id: 'cicd',
        name: 'CI/CD Pipelines',
        description: 'Automate testing and deployment',
        status: 'locked',
        duration: '2 weeks',
        resources: [
          { name: 'GitHub Actions', url: '#', type: 'Documentation' },
          { name: 'CI/CD Best Practices', url: '#', type: 'Article' },
        ],
        microSkills: ['GitHub Actions', 'Testing Automation', 'Deployment', 'Monitoring'],
      },
      {
        id: 'system-design',
        name: 'System Design Basics',
        description: 'Design scalable distributed systems',
        status: 'locked',
        duration: '4 weeks',
        resources: [
          { name: 'System Design Primer', url: '#', type: 'Guide' },
          { name: 'Designing Data-Intensive Apps', url: '#', type: 'Book' },
        ],
        microSkills: ['Scalability', 'Load Balancing', 'Caching', 'Databases'],
      },
    ],
  },
  {
    level: 'Industry-Ready',
    color: 'text-rose-500',
    bgColor: 'bg-rose-500',
    description: 'Enterprise-grade skills for professional roles',
    skills: [
      {
        id: 'aws',
        name: 'Cloud Architecture (AWS)',
        description: 'Deploy and manage cloud infrastructure',
        status: 'locked',
        duration: '6 weeks',
        resources: [
          { name: 'AWS Documentation', url: '#', type: 'Documentation' },
          { name: 'AWS Certified Cloud Practitioner', url: '#', type: 'Certification' },
        ],
        microSkills: ['EC2', 'S3', 'Lambda', 'RDS', 'CloudFormation'],
      },
      {
        id: 'microservices',
        name: 'Microservices Architecture',
        description: 'Build and manage microservices at scale',
        status: 'locked',
        duration: '4 weeks',
        resources: [
          { name: 'Microservices.io', url: '#', type: 'Guide' },
          { name: 'Building Microservices', url: '#', type: 'Book' },
        ],
        microSkills: ['Service Discovery', 'API Gateway', 'Message Queues', 'Observability'],
      },
      {
        id: 'production',
        name: 'Production Deployment',
        description: 'Deploy and maintain production applications',
        status: 'locked',
        duration: '3 weeks',
        resources: [
          { name: 'SRE Book', url: '#', type: 'Book' },
          { name: 'Production Best Practices', url: '#', type: 'Guide' },
        ],
        microSkills: ['Zero-Downtime Deploy', 'Logging', 'Monitoring', 'Incident Response'],
      },
    ],
  },
]

export default function RoadmapPage() {
  const [expandedSkill, setExpandedSkill] = useState<string | null>('nodejs')

  const getStatusIcon = (status: Skill['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-5 w-5 text-accent" />
      case 'in-progress':
        return (
          <div className="relative">
            <Circle className="h-5 w-5 text-primary" />
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
            />
          </div>
        )
      case 'available':
        return <Circle className="h-5 w-5 text-muted-foreground" />
      case 'locked':
        return <Lock className="h-5 w-5 text-muted-foreground" />
    }
  }

  const totalSkills = roadmapData.reduce((acc, level) => acc + level.skills.length, 0)
  const completedSkills = roadmapData.reduce(
    (acc, level) => acc + level.skills.filter((s) => s.status === 'completed').length,
    0
  )
  const progressPercentage = Math.round((completedSkills / totalSkills) * 100)

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
          Your Learning Roadmap
        </h1>
        <p className="mt-1 text-muted-foreground">
          Personalized skill tree for Full Stack Developer role.
        </p>
      </div>

      {/* Progress overview */}
      <Card className="mb-8">
        <CardContent className="py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Overall Progress</h2>
              <p className="text-sm text-muted-foreground">
                {completedSkills} of {totalSkills} skills completed
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-48">
                <Progress value={progressPercentage} className="h-3" />
              </div>
              <span className="text-2xl font-bold">{progressPercentage}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Roadmap levels */}
      <div className="relative space-y-8">
        {/* Vertical connection line */}
        <div className="absolute left-6 top-0 hidden h-full w-0.5 bg-border lg:left-1/2 lg:-translate-x-1/2 lg:block" />

        {roadmapData.map((level, levelIndex) => (
          <motion.div
            key={level.level}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: levelIndex * 0.15 }}
            className="relative"
          >
            {/* Level header */}
            <div className="mb-4 flex items-center gap-4 lg:justify-center">
              <div
                className={`h-4 w-4 rounded-full ${level.bgColor} ring-4 ring-background`}
              />
              <div className="lg:text-center">
                <Badge
                  variant="outline"
                  className={`text-xs font-medium uppercase tracking-wider ${level.color}`}
                >
                  {level.level}
                </Badge>
                <p className="mt-1 text-sm text-muted-foreground">
                  {level.description}
                </p>
              </div>
            </div>

            {/* Skills grid */}
            <div className="grid gap-4 lg:mx-auto lg:max-w-4xl lg:grid-cols-3">
              {level.skills.map((skill) => {
                const isExpanded = expandedSkill === skill.id
                return (
                  <motion.div key={skill.id} layout>
                    <Card
                      className={`cursor-pointer transition-all ${
                        skill.status === 'locked'
                          ? 'opacity-60'
                          : skill.status === 'in-progress'
                            ? 'border-primary/50 bg-primary/5'
                            : skill.status === 'completed'
                              ? 'border-accent/50'
                              : 'hover:border-accent/30'
                      } ${isExpanded ? 'lg:col-span-3' : ''}`}
                      onClick={() =>
                        skill.status !== 'locked' &&
                        setExpandedSkill(isExpanded ? null : skill.id)
                      }
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-3">
                            {getStatusIcon(skill.status)}
                            <div>
                              <CardTitle className="text-base">
                                {skill.name}
                              </CardTitle>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {skill.description}
                              </p>
                            </div>
                          </div>
                          {skill.status !== 'locked' && (
                            <Button variant="ghost" size="icon" className="shrink-0">
                              {isExpanded ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                        </div>
                      </CardHeader>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <CardContent className="space-y-4 border-t pt-4">
                              {/* Duration */}
                              <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>Estimated time: {skill.duration}</span>
                              </div>

                              {/* Micro-skills */}
                              <div>
                                <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                                  <Target className="h-4 w-4" />
                                  Micro-skills to acquire
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {skill.microSkills.map((ms, i) => (
                                    <Badge key={i} variant="secondary">
                                      {ms}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              {/* Resources */}
                              <div>
                                <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                                  <BookOpen className="h-4 w-4" />
                                  Learning Resources
                                </div>
                                <div className="space-y-2">
                                  {skill.resources.map((resource, i) => (
                                    <div
                                      key={i}
                                      className="flex items-center justify-between rounded-lg bg-secondary/50 p-2"
                                    >
                                      <div>
                                        <span className="text-sm font-medium">
                                          {resource.name}
                                        </span>
                                        <Badge
                                          variant="outline"
                                          className="ml-2 text-xs"
                                        >
                                          {resource.type}
                                        </Badge>
                                      </div>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                      >
                                        <ExternalLink className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Action button */}
                              {skill.status === 'available' && (
                                <Button className="w-full gap-2">
                                  <Play className="h-4 w-4" />
                                  Start Learning
                                </Button>
                              )}
                              {skill.status === 'in-progress' && (
                                <Button className="w-full gap-2">
                                  <Play className="h-4 w-4" />
                                  Continue Learning
                                </Button>
                              )}
                              {skill.status === 'completed' && (
                                <Button variant="outline" className="w-full gap-2 bg-transparent">
                                  <CheckCircle2 className="h-4 w-4" />
                                  Review Materials
                                </Button>
                              )}
                            </CardContent>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
