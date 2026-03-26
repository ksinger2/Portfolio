export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  tags: string[]
  accent: string
  tech: string[]
  whyIBuiltIt: string
  howIBuiltIt: string
  whatILearned: string
  howItHelps: string
  date?: string
  demoUrl?: string
  screenshot?: string
  screenshots?: string[]
}
