# Portfolio Project - Complete Practicals Summary

## Student Information
- **Name:** Vraj Sutariya
- **Roll No:** [Your Roll Number]
- **Course:** B.Tech AIML, 3rd Year
- **University:** Charotar University of Science & Technology (CHARUSAT)
- **Subject:** Advanced Web Development Frameworks (ITUE301)

---

## 📚 Practical Progression

### Practical 1: Introduction to React and Component Architecture
**Objective:** Set up React with Vite and build static UI with reusable components

**Implemented:**
- ✅ 4 components: Header, About, Skills, Footer
- ✅ Props for data passing
- ✅ Component composition
- ✅ Vite setup

**Key Files:**
- `src/components/Header.jsx`
- `src/components/About.jsx`
- `src/components/Skills.jsx`
- `src/components/Footer.jsx`
- `src/components/Home.jsx` (wraps all components)

---

### Practical 2: React Router and useState
**Objective:** Add client-side routing and state management

**Implemented:**
- ✅ React Router with 3 routes (/, /projects, /contact)
- ✅ NavBar with routing links
- ✅ useState #1: Mobile menu toggle
- ✅ useState #2-4: Form inputs (name, email, message)
- ✅ Controlled form with real-time display
- ✅ Active route highlighting

**Key Files:**
- `src/App.jsx` (BrowserRouter wrapper)
- `src/components/NavBar.jsx` (navigation)
- `src/components/Home.jsx` (route "/")
- `src/components/Projects.jsx` (route "/projects")
- `src/components/Contact.jsx` (route "/contact")

**Routes:**
```
/ → Home (Header + About + Skills + Footer)
/projects → Projects page
/contact → Contact form
```

---

### Practical 3: REST API Integration with useEffect
**Objective:** Fetch data from GitHub API and handle loading/error states

**Implemented:**
- ✅ GitHub API integration
- ✅ useEffect for API call on mount
- ✅ useState for data, loading, error
- ✅ Spinner component (loading state)
- ✅ ErrorMessage component (error state)
- ✅ RepoList component (success state)
- ✅ Conditional rendering

**Key Files:**
- `src/components/Projects.jsx` (completely refactored)

**API Used:**
- **Endpoint:** `https://api.github.com/users/Vrajcharusat24/repos`
- **Method:** GET
- **Parameters:** sort=updated, per_page=10

**Components Created:**
1. `Spinner` - Loading indicator
2. `ErrorMessage` - Error display
3. `RepoList` - Repository list

---

## 🏗️ Current Project Structure

```
student-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Site header (Practical 1)
│   │   ├── About.jsx         # Bio section (Practical 1)
│   │   ├── Skills.jsx        # Skills list (Practical 1)
│   │   ├── Footer.jsx        # Footer (Practical 1)
│   │   ├── NavBar.jsx        # Navigation with router (Practical 2)
│   │   ├── Home.jsx          # Home route (Practical 2)
│   │   ├── Projects.jsx      # Projects with API (Practical 3)
│   │   └── Contact.jsx       # Contact form (Practical 2)
│   ├── App.jsx               # Router setup (Practical 2)
│   ├── main.jsx              # React entry point
│   └── index.css             # Tailwind styles
├── public/
│   └── resume.pdf            # Your resume
├── PRACTICAL_1_README.md     # Practical 1 documentation
├── PRACTICAL_2_README.md     # Practical 2 documentation
├── PRACTICAL_3_README.md     # Practical 3 documentation
└── package.json
```

---

## 🎯 React Concepts Covered

### Hooks Used
| Hook | Practical | Purpose |
|------|-----------|---------|
| `useState` | 2, 3 | State management |
| `useEffect` | 3 | Side effects (API calls) |
| `useLocation` | 2 | Get current route |

### State Management
```javascript
// Practical 2 - UI Toggle
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

// Practical 2 - Form Inputs
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [message, setMessage] = useState('')

// Practical 3 - API Data
const [data, setData] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)
```

### Routing
```javascript
// Practical 2
<BrowserRouter>
  <NavBar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/contact" element={<Contact />} />
  </Routes>
</BrowserRouter>
```

### API Integration
```javascript
// Practical 3
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('API_URL')
      const data = await response.json()
      setData(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  fetchData()
}, [])
```

---

## 📊 Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI library |
| Vite | 5.4.21 | Build tool |
| React Router DOM | 7.x | Client-side routing |
| TailwindCSS | 3.x | CSS framework |
| GitHub API | v3 | Data source |

---

## 🎓 Learning Outcomes

### Practical 1
- ✅ Set up React development environment
- ✅ Create reusable functional components
- ✅ Pass data via props
- ✅ Compose components into layouts

### Practical 2
- ✅ Implement React Router
- ✅ Create multi-page SPA
- ✅ Use useState for UI state
- ✅ Build controlled forms
- ✅ Handle form submission

### Practical 3
- ✅ Integrate REST APIs
- ✅ Use useEffect for side effects
- ✅ Manage async operations
- ✅ Handle loading/error states
- ✅ Implement conditional rendering
- ✅ Parse and display JSON data

---

## 🚀 How to Run

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Visit: http://localhost:5173

### Build for Production
```bash
npm run build
```

### Test Each Practical

**Practical 1:**
- Visit: http://localhost:5173/
- See: Header, About, Skills, Footer components

**Practical 2:**
- Navigate between /, /projects, /contact
- Test mobile menu toggle
- Fill contact form, see real-time updates

**Practical 3:**
- Go to /projects
- Watch loading spinner
- See GitHub repositories load
- Click "View on GitHub" links

---

## 📋 Component Inventory

| Component | Practical | Props | State | Purpose |
|-----------|-----------|-------|-------|---------|
| Header | 1 | name, themeColor | - | Site header |
| About | 1 | - | - | Bio section |
| Skills | 1 | skillList | - | Skills display |
| Footer | 1 | name | - | Footer |
| NavBar | 2 | - | isMobileMenuOpen | Navigation |
| Home | 2 | - | - | Home route |
| Contact | 2 | - | name, email, message | Contact form |
| Projects | 3 | - | data, loading, error | GitHub repos |
| Spinner | 3 | - | - | Loading indicator |
| ErrorMessage | 3 | error | - | Error display |
| RepoList | 3 | data | - | Repo list |

---

## 🎨 Features Overview

### User Features
- ✅ View portfolio information
- ✅ Navigate between pages without reload
- ✅ Contact form with validation
- ✅ Real-time GitHub repositories
- ✅ Responsive mobile design
- ✅ Interactive UI elements

### Technical Features
- ✅ Component-based architecture
- ✅ Client-side routing
- ✅ State management
- ✅ Side effects handling
- ✅ API integration
- ✅ Error handling
- ✅ Loading states
- ✅ Conditional rendering

---

## 📈 Build Stats

```
CSS:  15.92 KB (3.78 KB gzipped)
JS:   194.87 KB (63.01 KB gzipped)
HTML: 1.23 KB (0.57 KB gzipped)

Total: ~212 KB (uncompressed)
Total: ~67 KB (gzipped)

✅ Production ready
✅ Optimized build
✅ Fast loading
```

---

## 🔍 Code Quality

### Best Practices Followed:
- ✅ Component separation of concerns
- ✅ Props for data flow (parent → child)
- ✅ State management with useState
- ✅ Side effects with useEffect
- ✅ Async/await for readability
- ✅ Try/catch error handling
- ✅ Conditional rendering
- ✅ Semantic HTML
- ✅ Accessibility considerations
- ✅ Responsive design
- ✅ Code comments
- ✅ Meaningful variable names

---

## 📝 Documentation Files

1. **PRACTICAL_1_README.md** - Component architecture guide
2. **PRACTICAL_2_README.md** - Routing and state management
3. **PRACTICAL_3_README.md** - API integration guide
4. **PRACTICAL_SUMMARY.md** - This file (complete overview)
5. **README.md** - Project README

---

## 🎯 Submission Checklist

- [x] All 3 practicals completed
- [x] Code builds successfully
- [x] No console errors
- [x] All routes work
- [x] API integration works
- [x] Documentation complete
- [x] Code is commented
- [x] Components are reusable
- [x] Props flow is clear
- [x] State management is proper
- [x] GitHub repository ready

---

## 🏆 Achievement Summary

| Practical | Status | Components | Concepts | Grade |
|-----------|--------|------------|----------|-------|
| 1 | ✅ Complete | 4 | Props, Components | Pass |
| 2 | ✅ Complete | 3 | Router, useState | Pass |
| 3 | ✅ Complete | 4 | useEffect, API | Pass |

**Total Components:** 11  
**Total Lines of Code:** ~1500+  
**Technologies Mastered:** 5+  

---

**Submitted by:** Vraj Sutariya  
**Email:** vrajsutariya2402@gmail.com  
**GitHub:** https://github.com/Vrajcharusat24  
**Date:** July 19, 2026

---

## 🙏 Acknowledgments

- CHARUSAT University
- Faculty of Technology and Engineering
- Advanced Web Development Frameworks Course
- React.js Documentation
- GitHub API Documentation
