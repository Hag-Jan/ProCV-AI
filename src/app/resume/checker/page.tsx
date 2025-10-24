'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { 
  DocumentTextIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  SparklesIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

interface AICheckMetrics {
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

interface AISuggestion {
  type: 'error' | 'warning' | 'suggestion'
  section: string
  message: string
  priority: 'high' | 'medium' | 'low'
  autoFixable: boolean
}

export default function ResumeCheckerPage() {
  const [file, setFile] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [atsScore, setAtsScore] = useState(0)
  const [metrics, setMetrics] = useState<AICheckMetrics | null>(null)
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([])

  const mockAnalysis = () => {
    // Simulate AI analysis
    const mockMetrics: AICheckMetrics = {
      fileFormat: 95,
      sectionHierarchy: 88,
      keywordMatch: 72,
      grammar: 90,
      achievements: 65,
      readability: 85,
      layout: 92,
      contactDetails: 100,
      fonts: 95,
      actionVerbs: 78,
      designComplexity: 85,
      skillRelevance: 70,
      keywordRepetition: 80,
      fileParsing: 98,
      resumeLength: 75,
      visualBalance: 88
    }

    const mockSuggestions: AISuggestion[] = [
      {
        type: 'warning',
        section: 'Experience',
        message: 'Add more quantifiable achievements to your work experience',
        priority: 'high',
        autoFixable: false
      },
      {
        type: 'suggestion',
        section: 'Skills',
        message: 'Include more industry-specific keywords from the job description',
        priority: 'medium',
        autoFixable: true
      },
      {
        type: 'error',
        section: 'Contact',
        message: 'Phone number format could be more consistent',
        priority: 'low',
        autoFixable: true
      },
      {
        type: 'suggestion',
        section: 'Summary',
        message: 'Consider adding more action verbs to make your summary more dynamic',
        priority: 'medium',
        autoFixable: true
      }
    ]

    const overallScore = Math.round(
      Object.values(mockMetrics).reduce((sum, score) => sum + score, 0) / Object.keys(mockMetrics).length
    )

    setMetrics(mockMetrics)
    setSuggestions(mockSuggestions)
    setAtsScore(overallScore)
    setAnalysisComplete(true)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleAnalyze = async () => {
    if (!file) return

    setIsAnalyzing(true)
    
    // Simulate API call
    setTimeout(() => {
      mockAnalysis()
      setIsAnalyzing(false)
    }, 3000)
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 90) return 'success'
    if (score >= 70) return 'secondary'
    return 'destructive'
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <XCircleIcon className="h-5 w-5 text-red-500" />
      case 'medium':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />
      case 'low':
        return <CheckCircleIcon className="h-5 w-5 text-blue-500" />
      default:
        return <CheckCircleIcon className="h-5 w-5 text-gray-500" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircleIcon className="h-5 w-5 text-red-500" />
      case 'warning':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />
      case 'suggestion':
        return <CheckCircleIcon className="h-5 w-5 text-blue-500" />
      default:
        return <CheckCircleIcon className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">AI Resume Checker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                Upload New Resume
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {!analysisComplete ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Get Your ATS Score
              </h2>
              <p className="text-lg text-gray-600">
                Upload your resume and get instant feedback on ATS compatibility, 
                grammar, and optimization suggestions.
              </p>
            </div>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Upload Your Resume</CardTitle>
                <CardDescription>
                  Supported formats: PDF, DOC, DOCX (Max 10MB)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  {file ? (
                    <div>
                      <p className="text-sm text-gray-600 mb-4">
                        Selected: {file.name}
                      </p>
                      <Button onClick={() => setFile(null)} variant="outline">
                        Remove File
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm text-gray-600 mb-4">
                        Drag and drop your resume here, or click to browse
                      </p>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload">
                        <Button asChild>
                          <span>Choose File</span>
                        </Button>
                      </label>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Job Description (Optional)</CardTitle>
                <CardDescription>
                  Paste a job description to get keyword matching analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <textarea
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Paste the job description here for keyword analysis..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                />
              </CardContent>
            </Card>

            <div className="text-center">
              <Button
                size="lg"
                onClick={handleAnalyze}
                disabled={!file || isAnalyzing}
                loading={isAnalyzing}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <SparklesIcon className="mr-2 h-5 w-5" />
                {isAnalyzing ? 'Analyzing...' : 'Analyze My Resume'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Score Overview */}
            <Card>
              <CardHeader>
                <CardTitle>ATS Score Overview</CardTitle>
                <CardDescription>
                  Your resume's compatibility with Applicant Tracking Systems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className={`text-6xl font-bold ${getScoreColor(atsScore)} mb-4`}>
                    {atsScore}
                  </div>
                  <Badge variant={getScoreBadgeVariant(atsScore)} className="text-lg px-4 py-2">
                    {atsScore >= 90 ? 'Excellent' : atsScore >= 70 ? 'Good' : 'Needs Improvement'}
                  </Badge>
                  <p className="mt-4 text-gray-600">
                    {atsScore >= 90 
                      ? 'Your resume is highly optimized for ATS systems!'
                      : atsScore >= 70 
                      ? 'Your resume is good but could use some improvements.'
                      : 'Your resume needs significant optimization for ATS compatibility.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Metrics */}
            {metrics && (
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Analysis</CardTitle>
                  <CardDescription>
                    Breakdown of 16 key factors that impact ATS performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(metrics).map(([key, score]) => (
                      <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm font-medium text-gray-700 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <Badge variant={getScoreBadgeVariant(score)}>
                          {score}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle>Improvement Suggestions</CardTitle>
                <CardDescription>
                  AI-powered recommendations to improve your resume
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg">
                      <div className="flex-shrink-0">
                        {getTypeIcon(suggestion.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-medium text-gray-900">{suggestion.section}</span>
                          {getPriorityIcon(suggestion.priority)}
                          <Badge variant={suggestion.priority === 'high' ? 'destructive' : suggestion.priority === 'medium' ? 'secondary' : 'outline'}>
                            {suggestion.priority}
                          </Badge>
                        </div>
                        <p className="text-gray-700 mb-2">{suggestion.message}</p>
                        {suggestion.autoFixable && (
                          <Button size="sm" variant="outline">
                            <SparklesIcon className="h-4 w-4 mr-2" />
                            Auto-Fix
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <Button size="lg" variant="outline">
                Download Report
              </Button>
              <Button size="lg">
                <ArrowRightIcon className="h-5 w-5 mr-2" />
                Improve Resume
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}