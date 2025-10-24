export const resumeTemplates = [
  {
    id: 'modern-professional',
    name: 'Modern Professional',
    category: 'IT',
    description: 'Clean and modern design perfect for tech professionals',
    thumbnail: '/templates/modern-professional.jpg',
    preview: '/templates/modern-professional-preview.jpg',
    isPremium: false,
    template: {
      layout: 'single-column',
      sections: ['personalInfo', 'summary', 'experience', 'education', 'skills'],
      styling: {
        primaryColor: '#2563eb',
        secondaryColor: '#64748b',
        fontFamily: 'Inter',
        fontSize: '14px'
      }
    }
  },
  {
    id: 'executive-classic',
    name: 'Executive Classic',
    category: 'Finance',
    description: 'Traditional and authoritative design for senior executives',
    thumbnail: '/templates/executive-classic.jpg',
    preview: '/templates/executive-classic-preview.jpg',
    isPremium: true,
    template: {
      layout: 'two-column',
      sections: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'certifications'],
      styling: {
        primaryColor: '#1f2937',
        secondaryColor: '#6b7280',
        fontFamily: 'Times New Roman',
        fontSize: '12px'
      }
    }
  },
  {
    id: 'creative-modern',
    name: 'Creative Modern',
    category: 'Design',
    description: 'Bold and creative design for designers and creatives',
    thumbnail: '/templates/creative-modern.jpg',
    preview: '/templates/creative-modern-preview.jpg',
    isPremium: true,
    template: {
      layout: 'creative',
      sections: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects'],
      styling: {
        primaryColor: '#7c3aed',
        secondaryColor: '#a78bfa',
        fontFamily: 'Poppins',
        fontSize: '14px'
      }
    }
  },
  {
    id: 'healthcare-clean',
    name: 'Healthcare Clean',
    category: 'Healthcare',
    description: 'Professional and clean design for healthcare professionals',
    thumbnail: '/templates/healthcare-clean.jpg',
    preview: '/templates/healthcare-clean-preview.jpg',
    isPremium: false,
    template: {
      layout: 'single-column',
      sections: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'certifications'],
      styling: {
        primaryColor: '#059669',
        secondaryColor: '#6b7280',
        fontFamily: 'Arial',
        fontSize: '13px'
      }
    }
  },
  {
    id: 'education-focused',
    name: 'Education Focused',
    category: 'Education',
    description: 'Academic-focused design for educators and researchers',
    thumbnail: '/templates/education-focused.jpg',
    preview: '/templates/education-focused-preview.jpg',
    isPremium: false,
    template: {
      layout: 'two-column',
      sections: ['personalInfo', 'summary', 'education', 'experience', 'publications', 'skills'],
      styling: {
        primaryColor: '#dc2626',
        secondaryColor: '#6b7280',
        fontFamily: 'Georgia',
        fontSize: '12px'
      }
    }
  },
  {
    id: 'marketing-dynamic',
    name: 'Marketing Dynamic',
    category: 'Marketing',
    description: 'Dynamic and engaging design for marketing professionals',
    thumbnail: '/templates/marketing-dynamic.jpg',
    preview: '/templates/marketing-dynamic-preview.jpg',
    isPremium: true,
    template: {
      layout: 'modern',
      sections: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'achievements'],
      styling: {
        primaryColor: '#f59e0b',
        secondaryColor: '#6b7280',
        fontFamily: 'Open Sans',
        fontSize: '14px'
      }
    }
  }
]

export const categories = [
  'IT',
  'Finance',
  'Design',
  'Healthcare',
  'Education',
  'Marketing',
  'Sales',
  'Engineering',
  'Consulting',
  'Other'
]