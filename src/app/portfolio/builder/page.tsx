'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { 
  PlusIcon, 
  TrashIcon,
  EyeIcon,
  PencilIcon,
  LinkIcon,
  PhotoIcon
} from '@heroicons/react/24/outline'

interface PortfolioProject {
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

export default function PortfolioBuilderPage() {
  const [activeTab, setActiveTab] = useState('projects')
  const [portfolioData, setPortfolioData] = useState({
    title: '',
    description: '',
    projects: [] as PortfolioProject[]
  })
  const [newProject, setNewProject] = useState<Partial<PortfolioProject>>({
    title: '',
    description: '',
    image: '',
    technologies: [],
    url: '',
    github: '',
    category: '',
    featured: false
  })
  const [newTech, setNewTech] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  const addProject = () => {
    if (newProject.title && newProject.description) {
      const project: PortfolioProject = {
        id: Date.now().toString(),
        title: newProject.title,
        description: newProject.description,
        image: newProject.image || '/placeholder-project.jpg',
        technologies: newProject.technologies || [],
        url: newProject.url,
        github: newProject.github,
        category: newProject.category || 'Web Development',
        featured: newProject.featured || false
      }
      
      setPortfolioData({
        ...portfolioData,
        projects: [...portfolioData.projects, project]
      })
      
      setNewProject({
        title: '',
        description: '',
        image: '',
        technologies: [],
        url: '',
        github: '',
        category: '',
        featured: false
      })
    }
  }

  const removeProject = (id: string) => {
    setPortfolioData({
      ...portfolioData,
      projects: portfolioData.projects.filter(project => project.id !== id)
    })
  }

  const toggleFeatured = (id: string) => {
    setPortfolioData({
      ...portfolioData,
      projects: portfolioData.projects.map(project =>
        project.id === id ? { ...project, featured: !project.featured } : project
      )
    })
  }

  const addTechnology = () => {
    if (newTech.trim()) {
      setNewProject({
        ...newProject,
        technologies: [...(newProject.technologies || []), newTech.trim()]
      })
      setNewTech('')
    }
  }

  const removeTechnology = (tech: string) => {
    setNewProject({
      ...newProject,
      technologies: (newProject.technologies || []).filter(t => t !== tech)
    })
  }

  const tabs = [
    { id: 'info', name: 'Portfolio Info', icon: 'ℹ️' },
    { id: 'projects', name: 'Projects', icon: '💼' },
    { id: 'preview', name: 'Preview', icon: '👁️' }
  ]

  const categories = [
    'Web Development',
    'Mobile Development',
    'Data Science',
    'Machine Learning',
    'UI/UX Design',
    'DevOps',
    'Other'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">Portfolio Builder</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
                <EyeIcon className="h-4 w-4 mr-2" />
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
              <Button>
                <LinkIcon className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Sections</CardTitle>
                <CardDescription>
                  Build your professional portfolio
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
          <div className="lg:col-span-3">
            {activeTab === 'info' && (
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Information</CardTitle>
                  <CardDescription>
                    Basic information about your portfolio
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Input
                    label="Portfolio Title"
                    placeholder="e.g., John Doe - Full Stack Developer"
                    value={portfolioData.title}
                    onChange={(e) => setPortfolioData({
                      ...portfolioData,
                      title: e.target.value
                    })}
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Portfolio Description
                    </label>
                    <textarea
                      className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Write a brief description of your portfolio and professional background..."
                      value={portfolioData.description}
                      onChange={(e) => setPortfolioData({
                        ...portfolioData,
                        description: e.target.value
                      })}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-6">
                {/* Add New Project */}
                <Card>
                  <CardHeader>
                    <CardTitle>Add New Project</CardTitle>
                    <CardDescription>
                      Showcase your work and achievements
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Project Title"
                        placeholder="e.g., E-commerce Website"
                        value={newProject.title || ''}
                        onChange={(e) => setNewProject({
                          ...newProject,
                          title: e.target.value
                        })}
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Category
                        </label>
                        <select
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newProject.category || ''}
                          onChange={(e) => setNewProject({
                            ...newProject,
                            category: e.target.value
                          })}
                        >
                          <option value="">Select category</option>
                          {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Description
                      </label>
                      <textarea
                        className="w-full h-24 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Describe your project, technologies used, and key features..."
                        value={newProject.description || ''}
                        onChange={(e) => setNewProject({
                          ...newProject,
                          description: e.target.value
                        })}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Project URL"
                        placeholder="https://your-project.com"
                        value={newProject.url || ''}
                        onChange={(e) => setNewProject({
                          ...newProject,
                          url: e.target.value
                        })}
                      />
                      <Input
                        label="GitHub URL"
                        placeholder="https://github.com/username/project"
                        value={newProject.github || ''}
                        onChange={(e) => setNewProject({
                          ...newProject,
                          github: e.target.value
                        })}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Technologies Used
                      </label>
                      <div className="flex space-x-2 mb-2">
                        <Input
                          placeholder="Add technology..."
                          value={newTech}
                          onChange={(e) => setNewTech(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && addTechnology()}
                        />
                        <Button onClick={addTechnology}>
                          <PlusIcon className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(newProject.technologies || []).map((tech) => (
                          <Badge key={tech} variant="secondary" className="flex items-center">
                            {tech}
                            <button
                              onClick={() => removeTechnology(tech)}
                              className="ml-2 text-gray-500 hover:text-gray-700"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={newProject.featured || false}
                          onChange={(e) => setNewProject({
                            ...newProject,
                            featured: e.target.checked
                          })}
                          className="mr-2"
                        />
                        Featured project
                      </label>
                    </div>

                    <Button onClick={addProject} className="w-full">
                      <PlusIcon className="h-4 w-4 mr-2" />
                      Add Project
                    </Button>
                  </CardContent>
                </Card>

                {/* Existing Projects */}
                {portfolioData.projects.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Your Projects</CardTitle>
                      <CardDescription>
                        Manage your portfolio projects
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {portfolioData.projects.map((project) => (
                          <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h3 className="font-semibold text-lg">{project.title}</h3>
                                  {project.featured && (
                                    <Badge variant="success">Featured</Badge>
                                  )}
                                  <Badge variant="outline">{project.category}</Badge>
                                </div>
                                <p className="text-gray-600 mb-3">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-3">
                                  {project.technologies.map((tech) => (
                                    <Badge key={tech} variant="secondary">{tech}</Badge>
                                  ))}
                                </div>
                                <div className="flex space-x-4 text-sm text-gray-500">
                                  {project.url && (
                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600">
                                      <LinkIcon className="h-4 w-4 mr-1" />
                                      Live Demo
                                    </a>
                                  )}
                                  {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600">
                                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                      </svg>
                                      GitHub
                                    </a>
                                  )}
                                </div>
                              </div>
                              <div className="flex space-x-2 ml-4">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => toggleFeatured(project.id)}
                                >
                                  {project.featured ? 'Unfeature' : 'Feature'}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => removeProject(project.id)}
                                >
                                  <TrashIcon className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'preview' && (
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Preview</CardTitle>
                  <CardDescription>
                    This is how your portfolio will look
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-white border border-gray-200 rounded-lg p-8">
                    {/* Portfolio Preview Content */}
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        {portfolioData.title || 'Your Portfolio Title'}
                      </h1>
                      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        {portfolioData.description || 'Your portfolio description will appear here.'}
                      </p>
                    </div>

                    {portfolioData.projects.length > 0 && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {portfolioData.projects.filter(p => p.featured).map((project) => (
                            <div key={project.id} className="border border-gray-200 rounded-lg p-6">
                              <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                                <PhotoIcon className="h-12 w-12 text-gray-400" />
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                              <p className="text-gray-600 mb-4">{project.description}</p>
                              <div className="flex flex-wrap gap-2 mb-4">
                                {project.technologies.map((tech) => (
                                  <Badge key={tech} variant="secondary">{tech}</Badge>
                                ))}
                              </div>
                              <div className="flex space-x-4">
                                {project.url && (
                                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                                    Live Demo
                                  </a>
                                )}
                                {project.github && (
                                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                                    GitHub
                                  </a>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>

                        {portfolioData.projects.filter(p => !p.featured).length > 0 && (
                          <div className="mt-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Other Projects</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {portfolioData.projects.filter(p => !p.featured).map((project) => (
                                <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                                  <div className="aspect-video bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                                    <PhotoIcon className="h-8 w-8 text-gray-400" />
                                  </div>
                                  <h3 className="font-semibold text-gray-900 mb-2">{project.title}</h3>
                                  <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                                  <div className="flex flex-wrap gap-1 mb-3">
                                    {project.technologies.slice(0, 3).map((tech) => (
                                      <Badge key={tech} variant="outline" className="text-xs">{tech}</Badge>
                                    ))}
                                    {project.technologies.length > 3 && (
                                      <Badge variant="outline" className="text-xs">+{project.technologies.length - 3}</Badge>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {portfolioData.projects.length === 0 && (
                      <div className="text-center py-12">
                        <PhotoIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No projects yet</h3>
                        <p className="text-gray-600">Add some projects to showcase your work</p>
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