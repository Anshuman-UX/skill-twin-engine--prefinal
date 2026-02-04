'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Briefcase,
  MapPin,
  Building2,
  DollarSign,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
} from 'lucide-react'

const mockJobs = [
  {
    title: 'Full Stack Developer',
    company: 'TechCorp India',
    location: 'Bangalore, India',
    salary: '12-18 LPA',
    match: 72,
    matchedSkills: ['React', 'Node.js', 'MongoDB', 'Git'],
    missingSkills: ['Docker', 'AWS', 'CI/CD'],
    posted: '2 days ago',
  },
  {
    title: 'Software Engineer - Backend',
    company: 'StartupXYZ',
    location: 'Remote',
    salary: '15-22 LPA',
    match: 65,
    matchedSkills: ['Python', 'PostgreSQL', 'REST APIs'],
    missingSkills: ['Kubernetes', 'Microservices', 'System Design'],
    posted: '1 week ago',
  },
  {
    title: 'Frontend Developer',
    company: 'DigitalAgency',
    location: 'Mumbai, India',
    salary: '8-12 LPA',
    match: 85,
    matchedSkills: ['React', 'TypeScript', 'CSS', 'Tailwind', 'Git'],
    missingSkills: ['Testing', 'Performance Optimization'],
    posted: '3 days ago',
  },
  {
    title: 'ML Engineer',
    company: 'AI Solutions',
    location: 'Hyderabad, India',
    salary: '18-28 LPA',
    match: 45,
    matchedSkills: ['Python', 'Data Analysis'],
    missingSkills: ['TensorFlow', 'PyTorch', 'MLOps', 'Deep Learning'],
    posted: '5 days ago',
  },
]

export default function JobsPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
          Job Insights
        </h1>
        <p className="mt-1 text-muted-foreground">
          Discover jobs that match your skills and see what you need to learn.
        </p>
      </div>

      {/* Search and filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search jobs by title, company, or skills..."
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Jobs grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {mockJobs.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full transition-colors hover:border-accent/50">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{job.title}</CardTitle>
                    <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                      <Building2 className="h-3.5 w-3.5" />
                      {job.company}
                    </div>
                  </div>
                  <Badge
                    variant={
                      job.match >= 75
                        ? 'default'
                        : job.match >= 50
                          ? 'secondary'
                          : 'outline'
                    }
                    className="text-sm"
                  >
                    {job.match}% match
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-3 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <DollarSign className="h-3.5 w-3.5" />
                    {job.salary}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Briefcase className="h-3.5 w-3.5" />
                    {job.posted}
                  </div>
                </div>

                {/* Matched skills */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Skills you have
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {job.matchedSkills.map((skill, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="bg-accent/10 text-accent hover:bg-accent/20"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Missing skills */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <XCircle className="h-4 w-4 text-destructive" />
                    Skills to acquire
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {job.missingSkills.map((skill, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="border-destructive/30 text-destructive"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="flex-1 gap-2 bg-transparent" size="sm">
                    <ExternalLink className="h-4 w-4" />
                    View Job
                  </Button>
                  <Button className="flex-1" size="sm">
                    Add to Roadmap
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
