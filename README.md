# ProCV AI - Smart Resume & Portfolio Builder

A modern, AI-powered web platform that helps users build professional resumes and portfolios using beautiful ATS-friendly templates, AI content generation, and an advanced AI resume checker.

## 🚀 Features

### Core Features
- **AI-Powered Resume Builder** - Generate professional content with AI suggestions
- **Advanced ATS Checker** - 16+ metrics for ATS compatibility scoring
- **Portfolio Builder** - Showcase projects and work with professional layouts
- **15+ Professional Templates** - ATS-optimized templates for all industries
- **Real-time Preview** - See changes instantly as you build
- **Multi-format Export** - PDF, DOCX, and shareable web links

### Authentication & User Management
- Email/Password authentication
- Google OAuth integration
- LinkedIn OAuth integration
- User dashboard with analytics
- Subscription management (Free/Premium)

### AI Features
- Content generation for summaries and descriptions
- Grammar and phrasing correction
- Keyword optimization for job descriptions
- ATS scoring with detailed feedback
- Auto-fix suggestions for common issues

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: MongoDB
- **Authentication**: NextAuth.js
- **UI Components**: Custom components with Headless UI
- **Icons**: Heroicons
- **Styling**: Tailwind CSS with custom design system

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd procv-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Fill in the required environment variables:
   ```env
   # Database
   DATABASE_URL="mongodb://localhost:27017/procv-ai"
   
   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # OAuth Providers
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   LINKEDIN_CLIENT_ID="your-linkedin-client-id"
   LINKEDIN_CLIENT_SECRET="your-linkedin-client-secret"
   
   # Stripe (for payments)
   STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
   STRIPE_SECRET_KEY="your-stripe-secret-key"
   STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"
   
   # OpenAI (for AI features)
   OPENAI_API_KEY="your-openai-api-key"
   
   # App Configuration
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Schema

The application uses MongoDB with the following main models:

- **User** - User accounts with subscription info
- **Resume** - User resumes with content and metadata
- **Portfolio** - User portfolios with projects
- **AICheck** - Resume analysis results and suggestions
- **Template** - Resume templates and styling
- **Account/Session** - NextAuth authentication data

## 🎨 Template System

The platform includes 15+ professional templates across categories:
- IT & Software Development
- Finance & Banking
- Design & Creative
- Healthcare
- Education
- Marketing
- Sales
- Engineering
- Consulting

Each template is:
- ATS-optimized for maximum compatibility
- Responsive and print-friendly
- Customizable with color schemes and fonts
- Available in free and premium tiers

## 🤖 AI Features

### Resume Checker
The AI resume checker analyzes 16 key factors:
1. File format and structure
2. Section hierarchy
3. Keyword match vs job description
4. Grammar and tone
5. Measurable achievements
6. Readability & text density
7. Layout and spacing
8. Contact details presence
9. Fonts & formatting
10. Action verbs and clarity
11. Design complexity (ATS risk)
12. Skill relevance
13. Keyword repetition
14. File parsing validation
15. Resume length optimization
16. Visual vs textual balance

### Content Generation
- Professional summaries tailored to industry
- Experience descriptions with action verbs
- Skill suggestions based on job requirements
- Achievement recommendations

## 📱 Pages & Routes

- `/` - Landing page with hero, templates, and resume checker widget
- `/auth/signin` - User sign in
- `/auth/signup` - User registration
- `/dashboard` - User dashboard with analytics
- `/resume/builder` - Resume creation and editing
- `/resume/checker` - AI resume analysis
- `/portfolio/builder` - Portfolio creation
- `/templates` - Template gallery
- `/admin` - Admin dashboard

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js app router pages
├── components/          # Reusable UI components
│   └── ui/             # Base UI components
├── lib/                # Utility functions and configurations
├── data/               # Static data and templates
└── types/              # TypeScript type definitions
```

### Key Components
- **Button** - Customizable button component
- **Input** - Form input with validation
- **Card** - Content container component
- **Badge** - Status and category indicators

### Styling
- Tailwind CSS for utility-first styling
- Custom design system with consistent colors and spacing
- Responsive design for all screen sizes
- Dark mode support (planned)

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- **Netlify**: Use `npm run build` and deploy the `out` folder
- **AWS**: Deploy using AWS Amplify or EC2
- **DigitalOcean**: Use App Platform or Droplets

### Environment Setup
Ensure all environment variables are properly configured in your deployment platform.

## 📊 Admin Features

The admin panel provides:
- User management and analytics
- Resume monitoring and statistics
- Template management
- Platform analytics and metrics
- Content moderation tools

## 🔒 Security

- NextAuth.js for secure authentication
- Prisma ORM for safe database queries
- Input validation and sanitization
- CSRF protection
- Rate limiting (planned)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@procv-ai.com or join our Discord community.

## 🗺️ Roadmap

- [ ] PDF/DOCX export functionality
- [ ] Stripe payment integration
- [ ] Advanced AI features with OpenAI
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Team collaboration features
- [ ] API for third-party integrations

---

Built with ❤️ by the ProCV AI team