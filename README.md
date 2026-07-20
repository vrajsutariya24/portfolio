# Vraj Sutariya - Portfolio Website

A modern, professional student portfolio built with React + Vite + TailwindCSS. Features clean design, smooth animations, and full responsiveness.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The site will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── NavBar.jsx      # Sticky navigation with active section highlighting
│   ├── Hero.jsx        # Landing section with terminal element
│   ├── About.jsx       # Bio and badges
│   ├── Skills.jsx      # Categorized skills grid
│   ├── Projects.jsx    # Detailed project cards
│   ├── Education.jsx   # Education credentials
│   ├── Contact.jsx     # Contact info and social links
│   └── Footer.jsx      # Simple footer
├── App.jsx             # Main app with all your data
├── index.css           # Tailwind imports and base styles
└── main.jsx            # React entry point
```

## 🎨 Design Features

- **Color Palette**: Blue (primary) + Amber (accent) on dark slate background
- **Typography**: Inter (body) + JetBrains Mono (code/accents)
- **Signature Element**: Terminal-style window in hero section
- **Responsive**: Mobile-first design with Tailwind breakpoints
- **Accessibility**: 
  - Keyboard navigation support
  - Visible focus states
  - ARIA labels for icon buttons
  - Respects `prefers-reduced-motion`
  - Semantic HTML
- **Animations**: Subtle hover effects, smooth transitions, fade-in animations

## 🔧 Customization

### Add Your Contact Details

Open `src/App.jsx` and update the `PERSONAL_INFO` object (lines 14-21):

```javascript
const PERSONAL_INFO = {
  name: 'Vraj Sutariya',
  role: 'AIML Student | 3rd Year',
  institution: 'Charotar University of Science & Technology',
  tagline: '3rd year AIML student building full-stack + AI projects',
  email: 'your.email@example.com',     // ← Update this
  github: 'https://github.com/yourusername',  // ← Update this
  linkedin: 'https://linkedin.com/in/yourusername',  // ← Update this
  resume: '/resume.pdf',
}
```

### Add Your Project Links

In `src/App.jsx`, find the `PROJECTS` array (lines 63-109) and add your GitHub and live demo links:

```javascript
{
  id: 1,
  title: 'IdeaValidator',
  // ... other fields
  githubLink: 'https://github.com/yourusername/ideavalidat
or',  // ← Add this
  liveLink: 'https://your-demo.vercel.app',  // ← Add this
}
```

### Add Your Resume

Place your `resume.pdf` file in the `/public` folder.

## 📊 How Data Flows

The portfolio follows a clean component architecture:

```
App.jsx (data source)
  ↓
  ├─ NavBar (receives activeSection from state)
  ├─ Hero (receives name, role, institution, tagline)
  ├─ About (receives bio)
  ├─ Skills (receives skills object)
  ├─ Projects (receives projects array)
  ├─ Education (receives education object)
  ├─ Contact (receives email, github, linkedin, resume)
  └─ Footer (receives name)
```

**Key Points:**
- All personal data lives in `App.jsx` (lines 14-112)
- Components receive data via props (no hardcoding)
- Intersection Observer tracks which section is visible
- Active section updates navbar highlighting
- Clean separation of data and presentation

## ✨ Key Features

✅ **Sticky Navigation** - Active section highlighting as you scroll  
✅ **Smooth Scroll** - Click nav links for smooth scrolling to sections  
✅ **Terminal Element** - Distinctive code-style greeting in hero  
✅ **Project Highlights** - Standout features prominently displayed  
✅ **Tech Stack Tags** - Each project shows technologies used  
✅ **Responsive Design** - Looks great on mobile, tablet, desktop  
✅ **Keyboard Navigation** - Fully accessible via keyboard  
✅ **Focus Indicators** - Clear focus states for accessibility  
✅ **Smooth Animations** - Subtle hover and entrance effects  
✅ **SEO Optimized** - Proper meta tags and semantic HTML  

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Google Fonts** - Inter & JetBrains Mono
- **Intersection Observer API** - For scroll detection

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1023px
- **Desktop**: ≥ 1024px

All components use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`) for adaptive layouts.

## 🎯 Student-Appropriate Tone

This portfolio is designed for a **3rd-year student**, not a corporate website. It:
- ✅ Uses honest, approachable language
- ✅ Highlights real projects with specific details
- ✅ Shows you're open to learning and collaborating
- ✅ Avoids marketing buzzwords like "enterprise-grade" or "industry-leading"
- ✅ Presents you as a student building real projects

## 🎓 Project Details Explained

### IdeaValidator
- **What it does**: AI-powered startup validation platform
- **Key feature**: 7-day actionable validation plan
- **Tech highlight**: Google Gemini API integration for AI generation
- **Deployment**: Multi-platform (Vercel frontend, Render backend, PostgreSQL database)

### Smart Classroom Management
- **What it does**: Digital fault reporting for educational equipment
- **Key feature**: Conflict prevention (blocks duplicate reports, shows who reported first)
- **Tech highlight**: Real-time admin dashboard with filtering and stats
- **Collaboration**: Built with a teammate (marked as team project)

## 📚 Interview/Viva Talking Points

If asked about this portfolio, you can explain:

### 1. Component Architecture
"I structured the app with reusable components. Each component receives data as props from the main App component, which makes it easy to update content without touching component code."

### 2. Intersection Observer
"I used the Intersection Observer API to detect which section is in the viewport. When a section enters the center of the screen, it updates the active state, which highlights the corresponding nav link. This is more performant than using scroll event listeners."

### 3. Accessibility
"I ensured keyboard navigation works throughout, added proper ARIA labels for icon-only buttons, used semantic HTML, and added visible focus indicators. The site also respects user motion preferences using the prefers-reduced-motion media query."

### 4. Responsive Design
"I used Tailwind's mobile-first approach with responsive utility classes. The layout adapts from single-column on mobile to multi-column grids on larger screens. I tested it down to 320px width."

### 5. Why TailwindCSS?
"Tailwind lets me build responsive, consistent UIs faster. I can see exactly what styles apply directly in the JSX, and it includes built-in responsive variants, dark mode support, and purges unused CSS in production."

### 6. Performance
"I used Vite for fast hot module replacement during development and optimized production builds. The site loads quickly because TailwindCSS purges unused styles, and I'm using SVG icons instead of icon libraries."

## 🌐 Deployment

### Option 1: Vercel (Recommended for students)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: Netlify
1. Run `npm run build`
2. Drag the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### Option 3: GitHub Pages
```bash
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 🔍 Pre-Deployment Checklist

- [ ] Updated email, GitHub, LinkedIn in `PERSONAL_INFO`
- [ ] Added GitHub repo links for both projects
- [ ] Added live demo links (if deployed)
- [ ] Placed resume in `/public` folder
- [ ] Tested all links work
- [ ] Verified mobile responsiveness
- [ ] Ran `npm run build` successfully
- [ ] Checked for console errors

## 💡 Customization Tips

### Change Logo Initials
In `src/components/NavBar.jsx` (line 54-56):
```javascript
<span className="text-accent-400">&lt;</span>
<span className="group-hover:text-primary-400 transition-colors">VS</span>  {/* Your initials */}
<span className="text-accent-400">/&gt;</span>
```

### Modify Color Scheme
In `tailwind.config.js` (lines 7-26), update the color values:
```javascript
colors: {
  primary: { /* blue shades */ },
  accent: { /* amber shades */ },
}
```

### Add More Projects
In `src/App.jsx`, add new project objects to the `PROJECTS` array following the same structure.

### Update Skills
In `src/App.jsx` (lines 25-61), modify the `SKILLS` object. You can add/remove categories or skills.

## 🐛 Troubleshooting

**Port already in use**
- Vite will automatically try another port (usually 5174)

**Tailwind styles not applying**
- Make sure `tailwind.config.js` content paths include all component files
- Check that `@tailwind` directives are in `src/index.css`

**Build fails**
- Run `npm install` to ensure all dependencies are installed
- Check console for syntax errors
- Verify all imports are correct

## 📝 License

This project is open source and available for personal use. Feel free to customize it for your own portfolio!

---

**Built with React + Vite + TailwindCSS**  
**Designed for students, by students**

Good luck with your internship and hackathon applications! 🚀

# portfolio
Personal portfolio built with React, Vite, and Tailwind CSS — showcasing my projects, skills, and background as an AIML student.
