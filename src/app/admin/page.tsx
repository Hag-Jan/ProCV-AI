'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { 
  UsersIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data
  const stats = {
    totalUsers: 1247,
    totalResumes: 3421,
    totalTemplates: 15,
    totalRevenue: 12450
  }

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', subscription: 'premium', createdAt: '2024-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', subscription: 'free', createdAt: '2024-01-14' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', subscription: 'premium', createdAt: '2024-01-13' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', subscription: 'free', createdAt: '2024-01-12' },
  ]

  const recentResumes = [
    { id: 1, title: 'Software Engineer Resume', user: 'John Doe', template: 'Modern Professional', createdAt: '2024-01-15', atsScore: 87 },
    { id: 2, title: 'Marketing Manager CV', user: 'Jane Smith', template: 'Marketing Dynamic', createdAt: '2024-01-14', atsScore: 92 },
    { id: 3, title: 'Data Scientist Resume', user: 'Mike Johnson', template: 'Executive Classic', createdAt: '2024-01-13', atsScore: 78 },
  ]

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'users', name: 'Users', icon: '👥' },
    { id: 'resumes', name: 'Resumes', icon: '📄' },
    { id: 'templates', name: 'Templates', icon: '🎨' },
    { id: 'analytics', name: 'Analytics', icon: '📈' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">ProCV AI</h1>
              <span className="ml-4 text-sm text-gray-500">Admin Panel</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Dashboard</Button>
              <Button variant="outline">Settings</Button>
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
                <CardTitle>Admin Menu</CardTitle>
                <CardDescription>
                  Manage your platform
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
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                          <UsersIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Users</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                          <DocumentTextIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Resumes</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.totalResumes.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                          <CogIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Templates</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.totalTemplates}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                          <ChartBarIcon className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Revenue</p>
                          <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Users</CardTitle>
                      <CardDescription>
                        Latest user registrations
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentUsers.map((user) => (
                          <div key={user.id} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{user.name}</p>
                              <p className="text-sm text-gray-600">{user.email}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge variant={user.subscription === 'premium' ? 'success' : 'secondary'}>
                                {user.subscription}
                              </Badge>
                              <span className="text-sm text-gray-500">{user.createdAt}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Resumes</CardTitle>
                      <CardDescription>
                        Latest resume creations
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentResumes.map((resume) => (
                          <div key={resume.id} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{resume.title}</p>
                              <p className="text-sm text-gray-600">{resume.user} • {resume.template}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">ATS: {resume.atsScore}</Badge>
                              <span className="text-sm text-gray-500">{resume.createdAt}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>User Management</CardTitle>
                      <CardDescription>
                        Manage user accounts and subscriptions
                      </CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64"
                      />
                      <Button>Export</Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-700">User</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Email</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Subscription</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Created</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentUsers.map((user) => (
                          <tr key={user.id} className="border-b border-gray-100">
                            <td className="py-3 px-4">
                              <div className="flex items-center">
                                <div className="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
                                <span className="font-medium text-gray-900">{user.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{user.email}</td>
                            <td className="py-3 px-4">
                              <Badge variant={user.subscription === 'premium' ? 'success' : 'secondary'}>
                                {user.subscription}
                              </Badge>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{user.createdAt}</td>
                            <td className="py-3 px-4">
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  <EyeIcon className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <PencilIcon className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <TrashIcon className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'resumes' && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Resume Management</CardTitle>
                      <CardDescription>
                        View and manage user resumes
                      </CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Search resumes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64"
                      />
                      <Button>Export</Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Resume</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">User</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Template</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">ATS Score</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Created</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentResumes.map((resume) => (
                          <tr key={resume.id} className="border-b border-gray-100">
                            <td className="py-3 px-4">
                              <span className="font-medium text-gray-900">{resume.title}</span>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{resume.user}</td>
                            <td className="py-3 px-4 text-gray-600">{resume.template}</td>
                            <td className="py-3 px-4">
                              <Badge variant={resume.atsScore >= 80 ? 'success' : resume.atsScore >= 60 ? 'secondary' : 'destructive'}>
                                {resume.atsScore}
                              </Badge>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{resume.createdAt}</td>
                            <td className="py-3 px-4">
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  <EyeIcon className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <PencilIcon className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <TrashIcon className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'templates' && (
              <Card>
                <CardHeader>
                  <CardTitle>Template Management</CardTitle>
                  <CardDescription>
                    Manage resume templates and categories
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <CogIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Template Management</h3>
                    <p className="text-gray-600 mb-6">
                      Manage your resume templates, categories, and styling options.
                    </p>
                    <Button>Manage Templates</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'analytics' && (
              <Card>
                <CardHeader>
                  <CardTitle>Analytics Dashboard</CardTitle>
                  <CardDescription>
                    Platform usage and performance metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <ChartBarIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics Dashboard</h3>
                    <p className="text-gray-600 mb-6">
                      View detailed analytics and performance metrics for your platform.
                    </p>
                    <Button>View Analytics</Button>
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