'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  User,
  Mail,
  GraduationCap,
  Github,
  Linkedin,
  Globe,
  FileText,
  CheckCircle2,
  Edit2,
} from 'lucide-react'

const mockProfile = {
  name: 'John Doe',
  email: 'john.doe@university.edu',
  avatar: '',
  university: 'Indian Institute of Technology',
  branch: 'Computer Science & Engineering',
  cgpa: '8.5',
  graduationYear: '2026',
  github: 'johndoe',
  linkedin: 'johndoe',
  portfolio: 'johndoe.dev',
  skills: [
    'JavaScript',
    'React',
    'Node.js',
    'Python',
    'SQL',
    'Git',
    'MongoDB',
    'TypeScript',
  ],
}

export default function ProfilePage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
          Profile
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage your profile information and connected accounts.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={mockProfile.avatar || "/placeholder.svg"} alt={mockProfile.name} />
                  <AvatarFallback className="text-2xl">
                    {mockProfile.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <h2 className="mt-4 text-xl font-semibold">{mockProfile.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {mockProfile.email}
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <Badge variant="secondary" className="gap-1">
                    <GraduationCap className="h-3 w-3" />
                    {mockProfile.branch}
                  </Badge>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={`https://github.com/${mockProfile.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={`https://linkedin.com/in/${mockProfile.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={`https://${mockProfile.portfolio}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="h-4 w-4" />
                    </a>
                  </Button>
                </div>

                <Button className="mt-6 w-full gap-2">
                  <Edit2 className="h-4 w-4" />
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6 lg:col-span-2"
        >
          {/* Academic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Academic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>University</Label>
                <Input value={mockProfile.university} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Branch</Label>
                <Input value={mockProfile.branch} readOnly />
              </div>
              <div className="space-y-2">
                <Label>CGPA</Label>
                <Input value={mockProfile.cgpa} readOnly />
              </div>
              <div className="space-y-2">
                <Label>Graduation Year</Label>
                <Input value={mockProfile.graduationYear} readOnly />
              </div>
            </CardContent>
          </Card>

          {/* Connected Accounts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Connected Accounts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5" />
                  <div>
                    <p className="font-medium">GitHub</p>
                    <p className="text-sm text-muted-foreground">
                      @{mockProfile.github}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  <span className="text-sm text-accent">Connected</span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5" />
                  <div>
                    <p className="font-medium">University Curriculum</p>
                    <p className="text-sm text-muted-foreground">
                      syllabus_2024.pdf
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  <span className="text-sm text-accent">Uploaded</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                Current Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {mockProfile.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
              <Button variant="outline" className="mt-4 gap-2 bg-transparent" size="sm">
                <Edit2 className="h-3 w-3" />
                Edit Skills
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
