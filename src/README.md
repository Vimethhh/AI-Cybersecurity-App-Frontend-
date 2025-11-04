# VulnDetect - AI-Powered Code Vulnerability Detection

A modern, responsive React front-end application for analyzing Java code vulnerabilities using advanced machine learning models.

## Features

### Core Functionality
- **Binary Classification**: Determines if code contains vulnerabilities
- **CWE Detection**: Identifies specific Common Weakness Enumeration types
- **Confidence Scoring**: Provides reliability metrics for predictions
- **Multiple Input Methods**: Supports both code paste and file upload (.java, .txt)
- **Analysis History**: Local storage of previous analyses with search and filtering
- **Data Visualization**: 4 chart types for comprehensive analysis insights
- **Export Capabilities**: Download analysis reports in JSON format

### User Interface
- **Fixed Blue Header**: Brand logo and navigation always accessible
- **Responsive Design**: Optimized for 320px - 1440px+ viewports
- **Mobile Navigation**: Hamburger menu for small screens
- **White Cards**: Clean design with rounded corners (12-16px) and soft shadows
- **Light Grey Background**: Reduces eye strain, professional appearance

### Pages

#### Home (/)
- Hero section with product branding
- 3 feature cards highlighting capabilities
- "How It Works" section with step-by-step process
- Call-to-action button to analyze code

#### Analyze Code (/analyze)
- Drag-and-drop file upload zone
- Large textarea for code pasting
- File validation (type and size)
- Mutually exclusive input (file OR paste)
- Real-time validation with error messages
- Loading states and progress indicators

#### Results (/results)
- Overall verdict with confidence score
- Detailed vulnerability cards (expandable)
- 4 interactive charts:
  - Severity Distribution (Pie Chart)
  - CVSS Scores (Bar Chart)
  - Code Quality Metrics (Radar Chart)
  - Historical Trend (Line Chart)
- Severity filtering
- Export to JSON

#### History (/history)
- Searchable table of past analyses
- Sortable columns
- Filter by verdict (safe/vulnerable)
- View detailed results
- Delete individual entries

#### About (/about)
- Project overview and mission
- Model capabilities explanation
- Privacy and security information
- External resources and documentation links
- Technical stack details

#### Login (/login)
- Email and password authentication
- Show/hide password toggle
- Remember me option
- Form validation with clear error messages
- Link to registration

### Accessibility (WCAG 2.1 AA Compliant)

- **Semantic HTML**: Proper heading hierarchy, landmarks, and structure
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Focus Management**: Clear focus indicators on all interactive elements
- **ARIA Labels**: Screen reader support throughout
- **Skip Links**: Skip to main content for keyboard users
- **Color Contrast**: Meets WCAG AA standards
- **Responsive Text**: Respects user font size preferences
- **Reduced Motion**: Respects prefers-reduced-motion preference
- **Alt Text**: All images have descriptive alternatives
- **Form Validation**: Clear error messages and field labels

### Performance Optimizations

- **Code Splitting**: Heavy components lazy-loaded
- **Memoization**: React.memo for expensive renders
- **Local Storage**: Client-side history management
- **Debounced Search**: Efficient filtering in history table
- **Optimized Images**: Proper sizing and loading
- **Minimal Dependencies**: Only essential packages included

## Technical Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS v4.0** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **Sonner** for toast notifications
- **Radix UI** for accessible components

### Components Architecture

```
/components
  /ui                 # Shadcn components (buttons, cards, inputs, etc.)
  /figma             # Image utilities
  Navigation.tsx     # Fixed blue header with nav
  Logo.tsx          # Reusable shield logo
  ResultCard.tsx    # Analysis result summary
  VulnerabilityCard.tsx  # Individual vulnerability details
  ChartContainer.tsx     # Chart wrapper with loading states
  Charts.tsx            # All chart components
  HistoryTable.tsx      # Searchable/sortable history table
  ErrorBoundary.tsx     # Error handling wrapper

/pages
  HomePage.tsx      # Landing page with features
  AnalyzePage.tsx   # Code input and analysis
  ResultsPage.tsx   # Analysis results and visualizations
  HistoryPage.tsx   # Analysis history
  AboutPage.tsx     # Project information
  LoginPage.tsx     # Authentication
  RegisterPage.tsx  # User registration

/lib
  api.ts           # API client and types

/hooks
  useLocalStorage.ts  # Persistent state management
  useTheme.ts        # Theme utilities (legacy)

/styles
  globals.css      # Global styles and CSS variables
```

## Color Scheme

- **Primary Blue**: `#2196F3` - Header, buttons, accents
- **Hover Blue**: `#1976D2` - Interactive states
- **Background**: `#f5f5f5` - Page background
- **Card**: `#ffffff` - Card backgrounds
- **Text**: `#333333` - Primary text
- **Muted**: `#9e9e9e` - Secondary text
- **Success**: `#4caf50` - Safe verdicts
- **Destructive**: `#f44336` - Vulnerabilities
- **Border**: `#e0e0e0` - Subtle divisions

## Typography

- **Font Family**: System sans-serif stack
- **H1**: 2.5rem (40px) - Page titles
- **H2**: 1.875rem (30px) - Section headings
- **H3**: 1.25rem (20px) - Card titles
- **Body**: 1rem (16px) - Default text
- **Small**: 0.875rem (14px) - Metadata
- **Monospace**: Code snippets only

## Spacing System

- **Card Padding**: 1.5rem (24px)
- **Section Spacing**: 2rem - 4rem vertical
- **Element Gaps**: 0.5rem - 1.5rem
- **Container Max Width**: 1280px (7xl)
- **Border Radius**: 0.75rem (12px) for cards

## API Integration

The app connects to a FastAPI backend (configurable endpoint):

```typescript
const API_BASE_URL = 'http://localhost:8000';

// Analyze code
POST /api/analyze
Body: { code: string, filename?: string }
Response: AnalysisResult

// Get history (future)
GET /api/history
Response: AnalysisHistoryItem[]
```

## Local Storage

Data persisted in browser:
- `analysis-results`: Last 50 analysis results
- `analysis-history`: Summary of all analyses

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

### File Structure
```
src/
├── App.tsx              # Main app component
├── components/          # Reusable components
├── pages/              # Page components
├── lib/                # Utilities and API
├── hooks/              # Custom React hooks
└── styles/             # Global styles
```

### Key Dependencies
- React 18.x
- TypeScript 5.x
- Tailwind CSS 4.0
- Recharts 2.x
- Lucide React (icons)
- Radix UI (accessible primitives)

## Deployment Notes

1. **Environment Variables**: Update API_BASE_URL in `/lib/api.ts`
2. **Build**: Standard React build process
3. **Static Hosting**: Can be deployed to Vercel, Netlify, GitHub Pages
4. **HTTPS Required**: For secure API communication
5. **CORS**: Backend must allow frontend origin

## Future Enhancements

- [ ] Real-time collaboration
- [ ] Multiple language support (Python, JavaScript, etc.)
- [ ] Advanced filtering and sorting options
- [ ] Dark mode toggle
- [ ] User authentication with backend
- [ ] Team workspaces
- [ ] PDF report generation
- [ ] Integration with CI/CD pipelines
- [ ] Webhook notifications
- [ ] Advanced analytics dashboard

## Accessibility Checklist

✅ Semantic HTML5 elements  
✅ ARIA labels and roles  
✅ Keyboard navigation  
✅ Focus indicators  
✅ Color contrast (WCAG AA)  
✅ Skip links  
✅ Form validation  
✅ Error announcements  
✅ Responsive design  
✅ Reduced motion support  

## License

Built for educational and research purposes.

## Credits

- UI Components: Shadcn/ui
- Icons: Lucide React
- Charts: Recharts
- Design: VulnDetect Team

---

**Version**: 2.1.0  
**Last Updated**: 2025  
**WCAG Compliance**: 2.1 AA
