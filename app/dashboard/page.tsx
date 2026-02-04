'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { TextShimmer } from '@/components/ui/text-shimmer'
import {
  Zap,
  Github,
  FileText,
  Target,
  Route,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  BarChart3,
  Plus,
  Trash2,
  Edit2,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface Skill {
  id: string
  name: string
  level: number
  category: string
}

interface RequiredSkill {
  name: string
  level: number
  required: number
  priority: 'critical' | 'high' | 'medium' | 'low'
}

const analysisSteps = [
  { name: 'Curriculum Parsing', icon: FileText },
  { name: 'GitHub Portfolio Scan', icon: Github },
  { name: 'CGPA Weighting', icon: BarChart3 },
  { name: 'Job Market Skill Extraction', icon: Target },
  { name: 'Gap Detection', icon: AlertCircle },
  { name: 'Roadmap Generation', icon: Route },
]

const mockSkillGaps = [
  { name: 'Docker & Containerization', priority: 'high' },
  { name: 'CI/CD Pipelines', priority: 'high' },
  { name: 'System Design', priority: 'medium' },
  { name: 'Cloud Architecture (AWS)', priority: 'medium' },
  { name: 'Microservices', priority: 'low' },
]

const categories = [
  'Language',
  'Framework',
  'Runtime',
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'DevOps',
  'Cloud',
  'Testing',
  'Other',
]

// Skills required by industry (these would come from job market analysis)
// Default levels are 0 - only populated after analysis
const defaultRequiredSkills: RequiredSkill[] = [
  { name: 'Docker & Kubernetes', level: 0, required: 80, priority: 'critical' },
  { name: 'CI/CD Pipelines', level: 0, required: 75, priority: 'critical' },
  { name: 'AWS/Cloud Services', level: 0, required: 80, priority: 'high' },
  { name: 'System Design', level: 0, required: 70, priority: 'high' },
  { name: 'Testing (Unit/E2E)', level: 0, required: 70, priority: 'medium' },
  { name: 'GraphQL', level: 0, required: 60, priority: 'medium' },
  { name: 'Redis/Caching', level: 0, required: 55, priority: 'medium' },
  { name: 'Microservices', level: 0, required: 65, priority: 'low' },
]

// Analyzed skill levels (populated after analysis based on user's input)
const analyzedRequiredSkills: RequiredSkill[] = [
  { name: 'Docker & Kubernetes', level: 15, required: 80, priority: 'critical' },
  { name: 'CI/CD Pipelines', level: 25, required: 75, priority: 'critical' },
  { name: 'AWS/Cloud Services', level: 30, required: 80, priority: 'high' },
  { name: 'System Design', level: 20, required: 70, priority: 'high' },
  { name: 'Testing (Unit/E2E)', level: 45, required: 70, priority: 'medium' },
  { name: 'GraphQL', level: 35, required: 60, priority: 'medium' },
  { name: 'Redis/Caching', level: 10, required: 55, priority: 'medium' },
  { name: 'Microservices', level: 20, required: 65, priority: 'low' },
]

const mockStats = {
  employabilityScore: 68,
  skillsMatched: 42,
  skillsGap: 15,
  roadmapProgress: 35,
}

const requiredSkills = defaultRequiredSkills; // Declare the requiredSkills variable

export default function DashboardPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  // User skills state
  const [userSkills, setUserSkills] = useState<Skill[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)

  // Form state
  const [skillName, setSkillName] = useState('')
  const [skillLevel, setSkillLevel] = useState([50])
  const [skillCategory, setSkillCategory] = useState('')

  const resetForm = () => {
    setSkillName('')
    setSkillLevel([50])
    setSkillCategory('')
    setEditingSkill(null)
  }

  const handleAddSkill = () => {
    if (!skillName || !skillCategory) return

    if (editingSkill) {
      // Update existing skill
      setUserSkills((prev) =>
        prev.map((s) =>
          s.id === editingSkill.id
            ? { ...s, name: skillName, level: skillLevel[0], category: skillCategory }
            : s
        )
      )
    } else {
      // Add new skill
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: skillName,
        level: skillLevel[0],
        category: skillCategory,
      }
      setUserSkills((prev) => [...prev, newSkill])
    }

    resetForm()
    setIsAddDialogOpen(false)
  }

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill)
    setSkillName(skill.name)
    setSkillLevel([skill.level])
    setSkillCategory(skill.category)
    setIsAddDialogOpen(true)
  }

  const handleDeleteSkill = (id: string) => {
    setUserSkills((prev) => prev.filter((s) => s.id !== id))
  }

  const startAnalysis = async () => {
    setIsAnalyzing(true)
    setAnalysisComplete(false)
    setCurrentStep(0)

    // Simulate analysis steps
    for (let i = 0; i < analysisSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800))
      setCurrentStep(i + 1)
    }

    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsAnalyzing(false)
    setAnalysisComplete(true)
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back! Track your skill development and employability score.
        </p>
      </div>

      {/* Analysis Trigger Section */}
      <AnimatePresence mode="wait">
        {!isAnalyzing && !analysisComplete ? (
          <motion.div
            key="trigger"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Skills Overview - Current vs Required */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Current Skills - User Input */}
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border/50 bg-accent/5">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    Your Current Skills
                    <Badge variant="secondary" className="ml-auto">
                      {userSkills.length} skills
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {userSkills.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                        <Plus className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <h3 className="mt-4 font-medium">No skills added yet</h3>
                      <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                        Add your current skills to see how they compare with
                        industry requirements.
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border/50">
                      {userSkills.map((skill, index) => (
                        <motion.div
                          key={skill.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="group flex items-center gap-4 p-4 transition-colors hover:bg-secondary/30"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate font-medium">
                                {skill.name}
                              </span>
                              <span className="shrink-0 text-sm font-semibold text-accent">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{
                                  duration: 0.8,
                                  delay: index * 0.05,
                                  ease: 'easeOut',
                                }}
                                className="h-full rounded-full bg-accent"
                              />
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className="shrink-0 text-xs text-muted-foreground"
                          >
                            {skill.category}
                          </Badge>
                          <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => handleEditSkill(skill)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={() => handleDeleteSkill(skill.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Add Skill Button */}
                  <div className="border-t border-border/50 p-4">
                    <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
                      setIsAddDialogOpen(open)
                      if (!open) resetForm()
                    }}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full gap-2 bg-transparent"
                        >
                          <Plus className="h-4 w-4" />
                          Add Skill
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {editingSkill ? 'Edit Skill' : 'Add New Skill'}
                          </DialogTitle>
                          <DialogDescription>
                            {editingSkill
                              ? 'Update your skill details below.'
                              : 'Enter your skill details below. Be honest about your proficiency level.'}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid gap-2">
                            <Label htmlFor="skill-name">Skill Name</Label>
                            <Input
                              id="skill-name"
                              placeholder="e.g., React.js, Python, Docker"
                              value={skillName}
                              onChange={(e) => setSkillName(e.target.value)}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="skill-category">Category</Label>
                            <Select
                              value={skillCategory}
                              onValueChange={setSkillCategory}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                              </SelectTrigger>
                              <SelectContent>
                                {categories.map((cat) => (
                                  <SelectItem key={cat} value={cat}>
                                    {cat}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-3">
                            <div className="flex items-center justify-between">
                              <Label>Proficiency Level</Label>
                              <span className="text-sm font-medium text-accent">
                                {skillLevel[0]}%
                              </span>
                            </div>
                            <Slider
                              value={skillLevel}
                              onValueChange={setSkillLevel}
                              max={100}
                              step={5}
                              className="w-full"
                            />
                            <div className="flex justify-between text-xs text-muted-foreground">
                              <span>Beginner</span>
                              <span>Intermediate</span>
                              <span>Expert</span>
                            </div>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => {
                              resetForm()
                              setIsAddDialogOpen(false)
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={handleAddSkill}
                            disabled={!skillName || !skillCategory}
                          >
                            {editingSkill ? 'Update Skill' : 'Add Skill'}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>

              {/* Required Skills */}
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border/50 bg-secondary/5">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                      <Target className="h-5 w-5" />
                    </div>
                    Skills Required
                    <Badge variant="secondary" className="ml-auto">
                      {analysisComplete ? `${analyzedRequiredSkills.length} gaps found` : 'Pending'}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {!analysisComplete ? (
                    // Empty state before analysis
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                        <Target className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <h3 className="mt-4 font-medium">No analysis yet</h3>
                      <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                        Run an analysis to discover which skills are in demand for your target roles.
                      </p>
                      <div className="mt-6 space-y-2">
                        <p className="text-xs font-medium text-muted-foreground">Example skills detected:</p>
                        <div className="flex flex-wrap justify-center gap-2">
                          {['Docker', 'CI/CD', 'AWS', 'System Design', 'Testing'].map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-dashed border-border bg-secondary/50 px-2.5 py-1 text-xs text-muted-foreground"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Show results after analysis
                    <div className="divide-y divide-border/50">
                      {analyzedRequiredSkills.map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center gap-4 p-4 transition-colors hover:bg-secondary/30"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate font-medium">
                                {skill.name}
                              </span>
                              <span className="shrink-0 text-sm text-muted-foreground">
                                {skill.level < skill.required ? (
                                  <span className="text-destructive">Gap: {skill.required - skill.level}%</span>
                                ) : (
                                  <span className="text-accent">Covered</span>
                                )}
                              </span>
                            </div>
                            <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min((skill.level / skill.required) * 100, 100)}%` }}
                                transition={{
                                  duration: 0.8,
                                  delay: index * 0.05,
                                  ease: 'easeOut',
                                }}
                                className={cn(
                                  'h-full rounded-full',
                                  skill.level >= skill.required
                                    ? 'bg-accent'
                                    : skill.level >= skill.required * 0.5
                                      ? 'bg-yellow-500'
                                      : 'bg-destructive'
                                )}
                              />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* CTA Section */}
            <Card className="mt-6 border-dashed bg-secondary/20">
              <CardContent className="flex flex-col items-center justify-center py-8 text-center sm:flex-row sm:justify-between sm:text-left">
                <div>
                  <h3 className="text-lg font-semibold">
                    Ready to analyze your skills?
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {userSkills.length > 0
                      ? `You have ${userSkills.length} skills added. Run analysis to see your personalized roadmap.`
                      : 'Add your skills above, then run analysis to get personalized recommendations.'}
                  </p>
                </div>
                <div className="mt-4 flex gap-3 sm:mt-0">
                  <Button
                    onClick={startAnalysis}
                    className="gap-2"
                    disabled={userSkills.length === 0}
                  >
                    <Zap className="h-4 w-4" />
                    Analyze Skills
                  </Button>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Github className="h-4 w-4" />
                    Import from GitHub
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : isAnalyzing ? (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardContent className="py-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="mb-8">
                    <TextShimmer className="text-xl font-medium">
                      Analyzing your {userSkills.length} skills against industry requirements...
                    </TextShimmer>
                  </div>

                  {/* Progress steps */}
                  <div className="w-full max-w-md space-y-3">
                    {analysisSteps.map((step, index) => (
                      <motion.div
                        key={step.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                          opacity: index <= currentStep ? 1 : 0.5,
                          x: 0,
                        }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4"
                      >
                        <div
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
                            index < currentStep
                              ? 'bg-accent text-accent-foreground'
                              : index === currentStep
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-secondary text-muted-foreground'
                          )}
                        >
                          {index < currentStep ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <step.icon className="h-5 w-5" />
                          )}
                        </div>
                        <span
                          className={cn(
                            'text-sm font-medium',
                            index <= currentStep
                              ? 'text-foreground'
                              : 'text-muted-foreground'
                          )}
                        >
                          {step.name}
                        </span>
                        {index === currentStep && (
                          <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                            }}
                            className="ml-auto text-xs text-muted-foreground"
                          >
                            Processing...
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="complete"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Employability Score
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {mockStats.employabilityScore}%
                  </div>
                  <Progress
                    value={mockStats.employabilityScore}
                    className="mt-2"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Skills Matched
                  </CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {mockStats.skillsMatched}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Out of 57 industry requirements
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Skill Gaps
                  </CardTitle>
                  <AlertCircle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{mockStats.skillsGap}</div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Priority skills to acquire
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Roadmap Progress
                  </CardTitle>
                  <Route className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {mockStats.roadmapProgress}%
                  </div>
                  <Progress value={mockStats.roadmapProgress} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            {/* Skill Gaps List */}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    Top Skill Gaps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockSkillGaps.map((gap, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
                      >
                        <span className="font-medium">{gap.name}</span>
                        <Badge
                          variant={
                            gap.priority === 'high'
                              ? 'destructive'
                              : gap.priority === 'medium'
                                ? 'default'
                                : 'secondary'
                          }
                        >
                          {gap.priority}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Link href="/dashboard/roadmap">
                    <Button variant="outline" className="mt-4 w-full gap-2 bg-transparent">
                      View Full Roadmap
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-accent" />
                    Recommended Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-lg border border-border/50 p-4">
                      <h4 className="font-medium">Start with Docker Basics</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Containerization is the most critical skill gap. Begin
                        with Docker fundamentals.
                      </p>
                      <Button size="sm" className="mt-3 gap-2">
                        Start Learning
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="rounded-lg border border-border/50 p-4">
                      <h4 className="font-medium">Connect GitHub Portfolio</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        We detected some projects that showcase hidden skills.
                      </p>
                      <Button size="sm" variant="outline" className="mt-3 gap-2 bg-transparent">
                        <Github className="h-3 w-3" />
                        Connect GitHub
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reset Button */}
            <div className="mt-6 flex justify-center">
              <Button
                variant="outline"
                onClick={() => setAnalysisComplete(false)}
                className="gap-2 bg-transparent"
              >
                <ArrowRight className="h-4 w-4 rotate-180" />
                Back to Skills Overview
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
