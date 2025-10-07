# CLIMAFIX Summit 2025 - Homepage Redesign

A modern, responsive homepage redesign for CLIMAFIX Summit, India's premier climate action conference. This project features a clean, component-based architecture that prominently showcases the summit's importance and highlights.

## 🚀 Features

- **Component-Based Architecture**: Well-organized, reusable React components
- **Modern Design**: Clean, professional layout with green color scheme representing sustainability
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Summit-Focused**: CLIMAFIX Summit 2025 is the central focus of the homepage
- **Interactive Elements**: Smooth hover effects and transitions
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Performance Optimized**: Fast loading with Vite build system
- **Live Deployment**: Successfully deployed on Vercel with automatic CI/CD

## 🎯 Key Sections

1. **Navigation**: Clean header with CLIMAFIX branding and navigation links
2. **Hero Section**: Eye-catching banner with summit title, description, and key statistics
3. **Summit Highlights**: Four key value propositions with engaging icons
4. **Past Summits**: Timeline showcasing previous summit editions (2023, 2024)
5. **Key Topics**: Interactive grid of important climate topics for 2025
6. **Call-to-Action**: Prominent registration section
7. **Footer**: Comprehensive footer with links and contact information

### My Approach

My goal was to build a clean and modern homepage that makes the CLIMAFIX Summit the main focus. I used a green color theme to match the topic of sustainability and designed it as a single page to make it easy for users to scroll through the information. I also added some small animations and a sticky navigation bar to make the website feel better to use.

## 🛠️ Technologies Used

- **React 19.1.1**: Latest React with modern features
- **Vite 7.1.7**: Lightning-fast build tool and development server
- **CSS3**: Modern styling with Flexbox and Grid layouts
- **Inter Font**: Professional typography from Google Fonts

## 📁 Project Structure

```
src/
├── components/              # Reusable React components
│   ├── Navigation.jsx       # Header navigation component
│   ├── Navigation.css       # Navigation styles
│   ├── HeroSection.jsx      # Main hero banner component
│   ├── HeroSection.css      # Hero section styles
│   ├── SummitHighlights.jsx # Summit highlights component
│   ├── SummitHighlights.css # Highlights styles
│   ├── PastSummits.jsx      # Past summits timeline component
│   ├── PastSummits.css      # Past summits styles
│   ├── KeyTopics.jsx        # Key topics grid component
│   ├── KeyTopics.css        # Topics styles
│   ├── CallToAction.jsx     # CTA section component
│   ├── CallToAction.css     # CTA styles
│   ├── Footer.jsx           # Footer component
│   └── Footer.css           # Footer styles
├── styles/
│   └── shared.css           # Shared styles and utilities
├── App.jsx                  # Main app component
├── App.css                  # Global styles
├── main.jsx                 # React entry point
└── assets/                  # Static assets

public/
└── vite.svg                 # Favicon

dist/                        # Production build (generated)
```

## 📦 Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd CLIMAFIX-assignment
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173` (or next available port)

4. **Build for production**

   ```bash
   npm run build
   ```

   The built files will be in the `dist/` directory

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🌐 Deployment

✅ **Successfully Deployed on Vercel!**

The project is deployed and live on Vercel with automatic deployments from GitHub. The website is optimized for production with:

- **Vercel**: ✅ Live deployment with automatic builds from GitHub
- **Performance**: Optimized bundle size (214.99 kB JS, 17.76 kB CSS)
- **CDN**: Global content delivery for fast loading worldwide
- **HTTPS**: Secure connection with SSL certificate

**Other hosting options:**

- **Netlify**: Drag and drop the `dist/` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions to build and deploy
- **Any Static Host**: Upload the contents of the `dist/` folder

### Live Demo

🌐 **Live Website**: [https://climafix-summit-task.vercel.app/](https://climafix-summit-task.vercel.app/)

The application is deployed on Vercel and accessible at the above URL.

## 📱 Responsive Design

The homepage is fully responsive and optimized for:

- **Desktop**: 1200px+ (Full layout with side-by-side elements)
- **Tablet**: 768px - 1199px (Adjusted spacing and font sizes)
- **Mobile**: 320px - 767px (Stacked layout with optimized touch targets)

## 🎨 Design System

- **Color Scheme**:

  - Primary Green: #2E8B57 (Sea Green)
  - Secondary Green: #228B22 (Forest Green)
  - Background: #f8f9fa (Light Gray)
  - Text: #333 (Dark Gray)

- **Typography**: Inter font family for modern, readable text
- **Layout**: CSS Grid and Flexbox for responsive layouts
- **Animations**: Subtle hover effects and smooth transitions
- **Accessibility**: Semantic HTML and proper contrast ratios

## 🔧 Component Architecture

Each component is self-contained with:

- **JSX**: Component logic and structure
- **CSS**: Component-specific styles
- **Props**: Configurable data and behavior
- **Responsive**: Mobile-first design approach

## 🔗 Summit Integration

The homepage seamlessly integrates with the CLIMAFIX ecosystem:

- **Summit 2025**: Main focus and call-to-action
- **Summit 2024**: `/summit/2024` - Previous year highlights
- **Summit 2023**: `/summit/2023` - Historical context
- **Contact**: summit@climafix.in for inquiries

## 📊 Performance

- **Build Size**: Optimized bundle size with Vite
- **Loading Speed**: Fast initial load with code splitting
- **SEO**: Proper meta tags and semantic structure
- **Accessibility**: WCAG compliant design

## 🚀 Future Enhancements

- Add animations and micro-interactions
- Implement dark mode toggle
- Add multi-language support
- Integrate with CMS for content management
- Add analytics and tracking

## 📧 Contact

For questions about the CLIMAFIX Summit:

- **Email**: summit@climafix.in
- **Website**: https://www.climafix.in/summit/

---

**Built for EAI Full Stack Development Internship Assignment**

_This project demonstrates modern React development practices, component-based architecture, responsive design, and clean code organization._
"# CLIMAFIX-Summit-task"
