'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { 
  PlusIcon, 
  TrashIcon,
  SparklesIcon,
  EyeIcon,
  DownloadIcon
} from '@heroicons/react/24/outline'

interface ResumeContent {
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
  experience: Array<{
    id: string
    company: string
    position: string
    location: string
    startDate: string
    endDate?: string
    current: boolean
    description: string[]
  }>
  education: Array<{
    id: string
    institution: string
    degree: string
    field: string
    location: string
    startDate: string
    endDate?: string
    gpa?: string
  }>
  skills: string[]
}

export default function ResumeBuilderPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('personal')
  const [resumeContent, setResumeContent] = useState<ResumeContent>({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: session?.user?.email || '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: []
  })

  const [newSkill, setNewSkill] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  const addExperience = () => {
    const newExperience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ['']
    }
    setResumeContent({
      ...resumeContent,
      experience: [...resumeContent.experience, newExperience]
    })
  }

  const updateExperience = (id: string, field: string, value: any) => {
    setResumeContent({
      ...resumeContent,
      experience: resumeContent.experience.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    })
  }

  const removeExperience = (id: string) => {
    setResumeContent({
      ...resumeContent,
      experience: resumeContent.experience.filter(exp => exp.id !== id)
    })
  }

  const addEducation = () => {
    const newEducation = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: ''
    }
    setResumeContent({
      ...resumeContent,
      education: [...resumeContent.education, newEducation]
    })
  }

  const updateEducation = (id: string, field: string, value: any) => {
    setResumeContent({
      ...resumeContent,
      education: resumeContent.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    })
  }

  const removeEducation = (id: string) => {
    setResumeContent({
      ...resumeContent,
      education: resumeContent.education.filter(edu => edu.id !== id)
    })
  }

  const addSkill = () => {
    if (newSkill.trim()) {
      setResumeContent({
        ...resumeContent,
        skills: [...resumeContent.skills, newSkill.trim()]
      })
      setNewSkill('')
    }
  }

  const removeSkill = (skill: string) => {
    setResumeContent({
      ...resumeContent,
      skills: resumeContent.skills.filter(s => s !== skill)
    })
  }

  const generateAIContent = (section: string) => {
    // Mock AI content generation
    const aiContent = {
      summary: "Results-driven software engineer with 5+ years of experience in full-stack development. Proven track record of delivering scalable web applications and leading cross-functional teams. Passionate about clean code, agile methodologies, and continuous learning.",
      experience: [
        "Led development of microservices architecture serving 100K+ users",
        "Improved application performance by 40% through code optimization",
        "Mentored junior developers and conducted code reviews"
      ]
    }
    
    if (section === 'summary') {
      setResumeContent({
        ...resumeContent,
        summary: aiContent.summary
      })
    }
  }

  const tabs = [
    { id: 'personal', name: 'Personal Info', icon: '👤' },
    { id: 'summary', name: 'Summary', icon: '📝' },
    { id: 'experience', name: 'Experience', icon: '💼' },
    { id: 'education', name: 'Education', icon: '🎓' },
    { id: 'skills', name: 'Skills', icon: '🛠️' },
    { id: 'preview', name: 'Preview', icon: '👁️' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => router.push('/dashboard')}>
                ← Back to Dashboard
              </Button>
              <h1 className="ml-4 text-xl font-semibold">Resume Builder</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
                <EyeIcon className="h-4 w-4 mr-2" />
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
              <Button>
                <DownloadIcon className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Resume Sections</CardTitle>
                <CardDescription>
                  Complete each section to build your resume
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="text-lg mr-3">{tab.icon}</span>
                      <span className="font-medium">{tab.name}</span>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'personal' && (
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Basic information that will appear at the top of your resume
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      value={resumeContent.personalInfo.firstName}
                      onChange={(e) => setResumeContent({
                        ...resumeContent,
                        personalInfo: { ...resumeContent.personalInfo, firstName: e.target.value }
                      })}
                    />
                    <Input
                      label="Last Name"
                      value={resumeContent.personalInfo.lastName}
                      onChange={(e) => setResumeContent({
                        ...resumeContent,
                        personalInfo: { ...resumeContent.personalInfo, lastName: e.target.value }
                      })}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Email"
                      type="email"
                      value={resumeContent.personalInfo.email}
                      onChange={(e) => setResumeContent({
                        ...resumeContent,
                        personalInfo: { ...resumeContent.personalInfo, email: e.target.value }
                      })}
                    />
                    <Input
                      label="Phone"
                      value={resumeContent.personalInfo.phone}
                      onChange={(e) => setResumeContent({
                        ...resumeContent,
                        personalInfo: { ...resumeContent.personalInfo, phone: e.target.value }
                      })}
                    />
                  </div>
                  <Input
                    label="Location"
                    value={resumeContent.personalInfo.location}
                    onChange={(e) => setResumeContent({
                      ...resumeContent,
                      personalInfo: { ...resumeContent.personalInfo, location: e.target.value }
                    })}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                      label="Website"
                      value={resumeContent.personalInfo.website || ''}
                      onChange={(e) => setResumeContent({
                        ...resumeContent,
                        personalInfo: { ...resumeContent.personalInfo, website: e.target.value }
                      })}
                    />
                    <Input
                      label="LinkedIn"
                      value={resumeContent.personalInfo.linkedin || ''}
                      onChange={(e) => setResumeContent({
                        ...resumeContent,
                        personalInfo: { ...resumeContent.personalInfo, linkedin: e.target.value }
                      })}
                    />
                    <Input
                      label="GitHub"
                      value={resumeContent.personalInfo.github || ''}
                      onChange={(e) => setResumeContent({
                        ...resumeContent,
                        personalInfo: { ...resumeContent.personalInfo, github: e.target.value }
                      })}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'summary' && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Professional Summary</CardTitle>
                      <CardDescription>
                        A brief overview of your professional background and key strengths
                      </CardDescription>
                    </div>
                    <Button variant="outline" onClick={() => generateAIContent('summary')}>
                      <SparklesIcon className="h-4 w-4 mr-2" />
                      Generate with AI
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <textarea
                    className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Write a compelling summary that highlights your key achievements and skills..."
                    value={resumeContent.summary}
                    onChange={(e) => setResumeContent({
                      ...resumeContent,
                      summary: e.target.value
                    })}
                  />
                </CardContent>
              </Card>
            )}

            {activeTab === 'experience' && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Work Experience</CardTitle>
                      <CardDescription>
                        List your professional work experience
                      </CardDescription>
                    </div>
                    <Button onClick={addExperience}>
                      <PlusIcon className="h-4 w-4 mr-2" />
                      Add Experience
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {resumeContent.experience.map((exp, index) => (
                    <div key={exp.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold">Experience #{index + 1}</h4>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeExperience(exp.id)}
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Company"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                        />
                        <Input
                          label="Position"
                          value={exp.position}
                          onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                        />
                        <Input
                          label="Location"
                          value={exp.location}
                          onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                        />
                        <div className="flex space-x-2">
                          <Input
                            label="Start Date"
                            type="month"
                            value={exp.startDate}
                            onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                          />
                          <Input
                            label="End Date"
                            type="month"
                            value={exp.endDate || ''}
                            onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                            disabled={exp.current}
                          />
                        </div>
                      </div>
                      <div className="mt-4">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                            className="mr-2"
                          />
                          Currently working here
                        </label>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description
                        </label>
                        <textarea
                          className="w-full h-20 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Describe your responsibilities and achievements..."
                          value={exp.description.join('\n')}
                          onChange={(e) => updateExperience(exp.id, 'description', e.target.value.split('\n'))}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === 'education' && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Education</CardTitle>
                      <CardDescription>
                        List your educational background
                      </CardDescription>
                    </div>
                    <Button onClick={addEducation}>
                      <PlusIcon className="h-4 w-4 mr-2" />
                      Add Education
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {resumeContent.education.map((edu, index) => (
                    <div key={edu.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold">Education #{index + 1}</h4>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeEducation(edu.id)}
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Institution"
                          value={edu.institution}
                          onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                        />
                        <Input
                          label="Degree"
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                        />
                        <Input
                          label="Field of Study"
                          value={edu.field}
                          onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                        />
                        <Input
                          label="Location"
                          value={edu.location}
                          onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                        />
                        <Input
                          label="Start Date"
                          type="month"
                          value={edu.startDate}
                          onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                        />
                        <Input
                          label="End Date"
                          type="month"
                          value={edu.endDate || ''}
                          onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                        />
                        <Input
                          label="GPA (Optional)"
                          value={edu.gpa || ''}
                          onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === 'skills' && (
              <Card>
                <CardHeader>
                  <CardTitle>Skills</CardTitle>
                  <CardDescription>
                    List your technical and soft skills
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Add a skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <Button onClick={addSkill}>
                      <PlusIcon className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resumeContent.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="flex items-center">
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="ml-2 text-gray-500 hover:text-gray-700"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'preview' && (
              <Card>
                <CardHeader>
                  <CardTitle>Resume Preview</CardTitle>
                  <CardDescription>
                    This is how your resume will look
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-white border border-gray-200 rounded-lg p-8 max-w-2xl mx-auto">
                    {/* Resume Preview Content */}
                    <div className="text-center mb-6">
                      <h1 className="text-2xl font-bold text-gray-900">
                        {resumeContent.personalInfo.firstName} {resumeContent.personalInfo.lastName}
                      </h1>
                      <div className="text-gray-600 space-y-1">
                        <p>{resumeContent.personalInfo.email}</p>
                        <p>{resumeContent.personalInfo.phone}</p>
                        <p>{resumeContent.personalInfo.location}</p>
                      </div>
                    </div>

                    {resumeContent.summary && (
                      <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">Summary</h2>
                        <p className="text-gray-700">{resumeContent.summary}</p>
                      </div>
                    )}

                    {resumeContent.experience.length > 0 && (
                      <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Experience</h2>
                        {resumeContent.experience.map((exp) => (
                          <div key={exp.id} className="mb-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                                <p className="text-gray-600">{exp.company}, {exp.location}</p>
                              </div>
                              <span className="text-gray-500">
                                {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                              </span>
                            </div>
                            {exp.description.length > 0 && (
                              <ul className="mt-2 list-disc list-inside text-gray-700">
                                {exp.description.map((desc, i) => (
                                  <li key={i}>{desc}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {resumeContent.education.length > 0 && (
                      <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Education</h2>
                        {resumeContent.education.map((edu) => (
                          <div key={edu.id} className="mb-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold text-gray-900">{edu.degree} in {edu.field}</h3>
                                <p className="text-gray-600">{edu.institution}, {edu.location}</p>
                                {edu.gpa && <p className="text-gray-500">GPA: {edu.gpa}</p>}
                              </div>
                              <span className="text-gray-500">
                                {edu.startDate} - {edu.endDate || 'Present'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {resumeContent.skills.length > 0 && (
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                          {resumeContent.skills.map((skill) => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}