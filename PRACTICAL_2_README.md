# Practical 2: React Router and useState

## Student Information
- **Name:** Vraj Sutariya
- **Course:** B.Tech AIML
- **University:** Charotar University of Science & Technology
- **Subject:** Advanced Web Development Frameworks (ITUE301)

## Objective
Extend the portfolio application from Practical 1 by adding React Router for client-side navigation and implementing useState for managing UI state and form inputs.

## Architecture

```
App.jsx (wrapped in <BrowserRouter>)
├── NavBar.jsx (links to all routes)
├── Route: "/" → Home.jsx
├── Route: "/projects" → Projects.jsx
└── Route: "/contact" → Contact.jsx (controlled form with useState)
```

## Components Overview

### 1. App.jsx (Root Component)
- **Wrapped in:** `<BrowserRouter>`
- **Purpose:** Main component with route configuration
- **Features:**
  - React Router setup
  - 3 routes defined (Home, Projects, Contact)
  - NavBar appears on all routes
  - No page reload on navigation

### 2. NavBar.jsx
- **Purpose:** Navigation with routing links
- **useState #1:** `isMobileMenuOpen` - Toggles mobile menu visibility
- **Features:**
  - `<Link>` components for navigation
  - Active route highlighting using `useLocation()`
  - Responsive mobile menu
  - Toggle button for mobile view

### 3. Home.jsx (Route: "/")
- **Purpose:** Landing page with portfolio content
- **Components Used:**
  - Header (site title, name)
  - About (bio)
  - Skills (skill list with props)
  - Footer (copyright)

### 4. Projects.jsx (Route: "/projects")
- **Purpose:** Display list of projects
- **Features:**
  - 3 projects rendered from array
  - Tech stack tags
  - GitHub links
  - Project descriptions

### 5. Contact.jsx (Route: "/contact")
- **Purpose:** Contact form with controlled inputs
- **useState #2, #3, #4:** Form state management
  - `name` - User's name input
  - `email` - User's email input
  - `message` - User's message input
- **Features:**
  - **Controlled Form:** All inputs bound to state
  - **Real-time Display:** Shows greeting as user types name
  - **Character Count:** Displays message length
  - Form submission handling
  - Form reset after submit
  - Contact information sidebar

## useState Implementation

### useState #1: Mobile Menu Toggle (NavBar.jsx)
```javascript
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

// Usage:
<button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
  Toggle Menu
</button>

{isMobileMenuOpen && (
  <ul>/* Mobile menu items */</ul>
)}
```

### useState #2: Form Input - Name (Contact.jsx)
```javascript
const [name, setName] = useState('')

// Controlled input:
<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

// Real-time display:
{name && <p>Hello, {name}! 👋</p>}
```

### useState #3: Form Input - Email (Contact.jsx)
```javascript
const [email, setEmail] = useState('')

<input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

### useState #4: Form Input - Message (Contact.jsx)
```javascript
const [message, setMessage] = useState('')

<textarea
  value={message}
  onChange={(e) => setMessage(e.target.value)}
/>

// Character count:
<p>Characters: {message.length}</p>
```

## React Router Implementation

### Route Configuration
```javascript
<BrowserRouter>
  <NavBar />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/contact" element={<Contact />} />
  </Routes>
</BrowserRouter>
```

### Navigation Links
```javascript
import { Link } from 'react-router-dom'

<Link to="/">Home</Link>
<Link to="/projects">Projects</Link>
<Link to="/contact">Contact</Link>
```

### Active Route Detection
```javascript
import { useLocation } from 'react-router-dom'

const location = useLocation()
const isActive = (path) => location.pathname === path

<Link 
  className={isActive('/projects') ? 'active' : 'inactive'}
  to="/projects"
>
  Projects
</Link>
```

## Key Features Demonstrated

### ✅ React Router
- Client-side routing (no page reload)
- 3 distinct routes
- Navigation with `<Link>` components
- Active route highlighting
- Browser back/forward button works

### ✅ useState Hook
- Mobile menu toggle (UI visibility)
- Form input management (controlled components)
- Real-time input display
- Form submission handling

### ✅ Controlled Forms
- All inputs bound to state
- onChange handlers update state
- Real-time feedback to user
- Form validation (required fields)
- Form reset functionality

## How to Run

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Visit: http://localhost:5173

### Build
```bash
npm run build
```

## Navigation Test

1. **Home Route ("/")**
   - Shows Header, About, Skills, Footer
   - Components from Practical 1

2. **Projects Route ("/projects")**
   - Displays 3 projects
   - Each with title, description, tech stack
   - GitHub links included

3. **Contact Route ("/contact")**
   - Contact form with 3 inputs
   - Real-time name greeting
   - Character counter for message
   - Contact information sidebar
   - Form submission alert

## Key Concepts Explained

### Why React Router?
- **SPA Experience:** No page reloads, faster navigation
- **Clean URLs:** `/projects` instead of `/#projects`
- **Browser History:** Back/forward buttons work naturally
- **Code Splitting:** Can lazy load routes for better performance

### Why Controlled Components?
- **Single Source of Truth:** State controls the input value
- **Predictable:** Always know what the input value is
- **Easy Validation:** Can validate on every keystroke
- **React Way:** Follows React's data flow pattern

### Why useState?
- **Dynamic UI:** Toggle visibility, show/hide elements
- **Form Management:** Capture and validate user input
- **Real-time Updates:** UI updates as state changes
- **Simple State:** No need for complex state management

## Requirements Checklist

- [x] React Router installed and configured
- [x] App wrapped in `<BrowserRouter>`
- [x] NavBar component with routing links
- [x] 3 routes implemented (Home, Projects, Contact)
- [x] Each route renders distinct component
- [x] No page reload on navigation
- [x] useState #1: Mobile menu toggle (UI visibility)
- [x] useState #2, #3, #4: Form inputs (state management)
- [x] Controlled form on Contact page
- [x] Real-time input display
- [x] Active route highlighting

## Technologies Used

- **React 18** - UI library
- **React Router DOM 7** - Client-side routing
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **useState Hook** - State management

## Build Status

```
✅ Build successful
CSS: 14.71 KB (3.52 KB gzipped)
JS:  192.62 KB (62.50 KB gzipped)
```

## Learning Outcomes Achieved

1. ✅ Implemented React Router for client-side navigation
2. ✅ Created multi-page SPA with 3 routes
3. ✅ Used useState for UI toggle (mobile menu)
4. ✅ Implemented controlled form with multiple inputs
5. ✅ Displayed user input in real-time
6. ✅ Handled form submission
7. ✅ Added active route highlighting

---

**Submitted by:** Vraj Sutariya  
**Date:** July 19, 2026  
**Practical:** 2 - React Router and useState
