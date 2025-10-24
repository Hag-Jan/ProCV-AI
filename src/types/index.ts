export interface User {
  id: string
  name?: string
  email: string
  image?: string
  subscription: 'free' | 'premium'
  createdAt: Date
  updatedAt: Date
}

export interface Resume {
  id: string
  userId: string
  title: string
  templateId: string
  content: ResumeContent
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ResumeContent {
  personalInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    location: string
    website?: string
    linkedin?: string
    github?: string
  }
  summary: string
  experience: Experience[]
  education: Education[]
  skills: string[]
  projects?: Project[]
  certifications?: Certification[]
  languages?: Language[]
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate?: string
  current: boolean
  description: string[]
  achievements?: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  location: string
  startDate: string
  endDate?: string
  gpa?: string
  honors?: string[]
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  url?: string
  github?: string
  startDate: string
  endDate?: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
  credentialId?: string
  url?: string
}

export interface Language {
  name: string
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced' | 'Native'
}

export interface Template {
  id: string
  name: string
  category: string
  description: string
  thumbnail: string
  preview: string
  template: TemplateStructure
  isPremium: boolean
  isActive: boolean
}

export interface TemplateStructure {
  layout: 'single-column' | 'two-column' | 'modern' | 'creative'
  sections: string[]
  styling: {
    primaryColor: string
    secondaryColor: string
    fontFamily: string
    fontSize: string
  }
}

export interface AICheck {
  id: string
  userId: string
  resumeId?: string
  score: number
  metrics: AICheckMetrics
  suggestions: AISuggestion[]
  jobDescription?: string
  createdAt: Date
}

export interface AICheckMetrics {
  fileFormat: number
  sectionHierarchy: number
  keywordMatch: number
  grammar: number
  achievements: number
  readability: number
  layout: number
  contactDetails: number
  fonts: number
  actionVerbs: number
  designComplexity: number
  skillRelevance: number
  keywordRepetition: number
  fileParsing: number
  resumeLength: number
  visualBalance: number
}

export interface AISuggestion {
  type: 'error' | 'warning' | 'suggestion'
  section: string
  message: string
  priority: 'high' | 'medium' | 'low'
  autoFixable: boolean
}

export interface Portfolio {
  id: string
  userId: string
  title: string
  description?: string
  projects: PortfolioProject[]
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

export interface PortfolioProject {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  url?: string
  github?: string
  category: string
  featured: boolean
}