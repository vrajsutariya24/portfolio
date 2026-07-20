# Practical 1: Introduction to React and Component Architecture

## Student Information
- **Name:** Vraj Sutariya
- **Course:** B.Tech AIML
- **University:** Charotar University of Science & Technology
- **Subject:** Advanced Web Development Frameworks (ITUE301)

## Objective
To set up a React development environment using Vite and build a static UI using independently structured, reusable components.

## Project Structure

```
student-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Site title and student name
│   │   ├── About.jsx       # Short bio text
│   │   ├── Skills.jsx      # List of skills (receives props)
│   │   └── Footer.jsx      # Contact and copyright info
│   ├── App.jsx             # Main component that composes all parts
│   ├── index.css           # Tailwind styles
│   └── main.jsx            # React entry point
├── public/
│   └── resume.pdf          # Your resume file
└── package.json
```

## Components Overview

### 1. Header Component
- **Props:** `name` (string), `themeColor` (string)
- **Purpose:** Displays site title and student name
- **Features:** Uses inline style for theme color

### 2. About Component
- **Props:** None (self-contained)
- **Purpose:** Displays short bio paragraph
- **Features:** Clean card layout with bio text

### 3. Skills Component
- **Props:** `skillList` (array of strings)
- **Purpose:** Displays list of skills dynamically
- **Features:** Maps through skills array and renders each as a chip

### 4. Footer Component
- **Props:** `name` (string)
- **Purpose:** Displays contact info and copyright
- **Features:** Shows email link and current year

## Key Concepts Demonstrated

✅ **Component-Based Architecture:** Each component has single responsibility  
✅ **Props Usage:** Data flows from App.jsx to child components  
✅ **Reusability:** Skills component can display any array of skills  
✅ **JSX Syntax:** Embedding JavaScript expressions in markup  
✅ **Functional Components:** Modern React pattern using functions  
✅ **Array Mapping:** Dynamic rendering of skill list  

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

### Build for Production
```bash
npm run build
```

## Customization

### Change Student Name
Edit `src/App.jsx`:
```javascript
const STUDENT_NAME = 'Your Name'
```

### Change Theme Color
Edit `src/App.jsx`:
```javascript
const THEME_COLOR = '#your-color'
```

### Add/Remove Skills
Edit `src/App.jsx`:
```javascript
const SKILL_LIST = [
  'Skill 1',
  'Skill 2',
  // Add more...
]
```

### Update Bio
Edit `src/components/About.jsx` - change the paragraph text

## Props Data Flow

```
App.jsx (parent)
  ↓
  ├─ Header.jsx (receives: name, themeColor)
  ├─ About.jsx (no props - self-contained)
  ├─ Skills.jsx (receives: skillList array)
  └─ Footer.jsx (receives: name)
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern JavaScript features

## Learning Outcomes Achieved

1. ✅ Set up React development environment with Vite
2. ✅ Created 4 independently structured components
3. ✅ Used props to pass data from parent to child
4. ✅ Composed components into single-page layout
5. ✅ Applied clean component architecture principles

## Build Status

```
✅ Build successful
CSS: 8.91 KB (2.46 KB gzipped)
JS:  145 KB (46.71 KB gzipped)
```

## Requirements Checklist

- [x] React application created using Vite
- [x] 4 reusable components (Header, About, Skills, Footer)
- [x] Each component independently structured
- [x] Props used in minimum 2 components (Header, Skills, Footer)
- [x] No logic or JSX duplicated
- [x] Single-page layout composition
- [x] Application runs without errors

## Additional Features Implemented

- Responsive design (mobile-friendly)
- TailwindCSS for modern styling
- Hover effects on skill chips
- Dark theme design
- Clean code organization

---

**Submitted by:** Vraj Sutariya  
**Date:** July 19, 2026  
**Practical:** 1 - Introduction to React and Component Architecture
