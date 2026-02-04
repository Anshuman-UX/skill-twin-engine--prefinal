'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Moon, Sun, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function Navbar() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <Zap className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Skill-Twin
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#problem"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Problem
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            How It Works
          </Link>
          <Link
            href="#roadmap"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Roadmap
          </Link>
          <Link
            href="#sdg"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            SDG Alignment
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              document.documentElement.classList.add('theme-transition')
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
              setTimeout(() => {
                document.documentElement.classList.remove('theme-transition')
              }, 300)
            }}
            className="relative overflow-hidden text-muted-foreground transition-colors hover:text-foreground"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && resolvedTheme === 'dark' ? (
                <motion.div
                  key="moon"
                  initial={{ y: 20, opacity: 0, rotate: -90 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -20, opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                  <Moon className="h-4 w-4" />
                </motion.div>
              ) : mounted ? (
                <motion.div
                  key="sun"
                  initial={{ y: 20, opacity: 0, rotate: 90 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -20, opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                  <Sun className="h-4 w-4" />
                </motion.div>
              ) : (
                <div className="h-4 w-4" />
              )}
            </AnimatePresence>
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>
    </motion.header>
  )
}
