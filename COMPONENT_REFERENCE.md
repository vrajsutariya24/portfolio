# Component Reference Guide

This document explains each component, its purpose, and the props it receives.

## 🏗️ Component Architecture

```
App.jsx (manages state & data)
│
├─ NavBar (sticky navigation)
├─ Hero (landing section)
├─ About (bio & education)
├─ Skills (technical skills)
├─ Projects (portfolio projects)
├─ Contact (contact info & socials)
└─ Footer (copyright & attribution)
```

---

## Components

### 1. NavBar
**File**: `src/components/NavBar.jsx`  
**Purpose**: Sticky navigation bar that highlights the current section as you scroll

**Props**:
- `activeSection` (string) - ID of currently visible section (managed by Intersection Observer)

**Features**:
- Smooth scroll to sections on click
- Active link highlighting
- Shadow effect on scroll
- Responsive (hides on very small screens)

**Customization**:
- Change logo initials (line 47-51)
- Modify nav items array (line 21-27)

---

### 2. Hero
**File**: `src/components/Hero.jsx`  
**Purpose**: Landing section with terminal-style greeting and CTA buttons

**Props**:
- `name` (string) - Your full name
- `role` (string) - Your role/title  
- `tagline` (string) - One-line description

**Features**:
- Terminal window animation
- Animated text entrance
- CTA buttons
- Scroll indicator
- Background grid decoration

**Signature Element**: The terminal window is the visual "signature" of this portfolio

---

### 3. About
**File**: `src/components/About.jsx`  
**Purpose**: Tell your story and show education credentials

**Props**:
- `bio` (array of strings) - Paragraphs about yourself
- `education` (object):
  - `degree` (string)
  - `institution` (string)  
  - `year` (string)
  - `gpa` (string, optional)

**Features**:
- Two-column layout (bio + education card)
- Hover effect on education card
- Graduation cap icon

---

### 4. Skills
**File**: `src/components/Skills.jsx`  
**Purpose**: Display technical skills organized by category

**Props**:
- `skills` (object) - Keys are categories, values are arrays of skills
  ```javascript
  {
    'Languages': ['JavaScript', 'Python'],
    'Frameworks': ['React', 'Node.js']
  }
  ```

**Features**:
- Auto-grid layout (responsive)
- Skill count badge per category
- Hover effects on cards and items
- Gradient border on hover

---

### 5. Projects
**File**: `src/components/Projects.jsx`  
**Purpose**: Showcase your portfolio projects

**Props**:
- `projects` (array of objects):
  ```javascript
  {
    id: number,
    title: string,
    description: string,
    techStack: array of strings,
    liveLink: string (optional),
    githubLink: string (optional)
  }
  ```

**Features**:
- Responsive grid layout
- Folder icon for each project
- GitHub and live demo links
- Tech stack tags
- Hover lift effect
- Top accent line on hover

**Icons**:
- GitHub: Octocat logo
- Live demo: External link icon
- Folder: Code folder icon

---

### 6. Contact
**File**: `src/components/Contact.jsx`  
**Purpose**: Provide ways to get in touch

**Props**:
- `email` (string) - Your email address
- `github` (string) - GitHub profile URL
- `linkedin` (string) - LinkedIn profile URL  
- `resume` (string) - Resume file path

**Features**:
- Large email CTA button
- Social media links with icons
- Direct mailto links
- Responsive button layout

---

### 7. Footer
**File**: `src/components/Footer.jsx`  
**Purpose**: Simple footer with copyright

**Props**:
- `name` (string) - Your name for copyright

**Features**:
- Code symbol decoration
- Animated heart
- Tech stack credit
- Centered layout

---

## 🎨 Styling Conventions

Each component follows this pattern:

```
ComponentName.jsx   # Component logic
ComponentName.css   # Component styles
```

### CSS Organization

Each CSS file is organized with comments:

```css
/* ============================================
   SECTION NAME
   ============================================ */
```

### Class Naming (BEM-inspired)

```css
.component__element          /* Element of component */
.component__element--modifier /* Modified version */
```

Example:
```css
.navbar__link           /* Base link style */
.navbar__link--active   /* Active state */
```

---

## 🔄 Data Flow

### How Intersection Observer Works

1. Each section has an `id` attribute (hero, about, skills, projects, contact)
2. `App.jsx` sets up Intersection Observer on mount
3. When a section enters viewport center, observer fires
4. State updates: `setActiveSection(sectionId)`
5. NavBar receives updated `activeSection` prop
6. Active nav link gets highlighted

### Why This Pattern?

- **Centralized Data**: All content in one place (`App.jsx`)
- **Reusable Components**: Components only handle display
- **Easy Updates**: Change data without touching components
- **Type Safety**: Easy to add TypeScript later
- **Clear Flow**: Parent → Child, no prop drilling

---

## 🎯 Customization Tips

### Adding a New Section

1. **Create Component**:
   ```javascript
   // src/components/NewSection.jsx
   function NewSection({ yourData }) {
     return <section id="newsection">...</section>
   }
   ```

2. **Import in App.jsx**:
   ```javascript
   import NewSection from './components/NewSection.jsx'
   ```

3. **Add to render**:
   ```javascript
   <NewSection yourData={YOUR_DATA} />
   ```

4. **Update NavBar** (optional):
   Add to `navItems` array in `NavBar.jsx`

### Removing a Section

1. Remove import from `App.jsx`
2. Remove component from JSX
3. Remove nav item from `NavBar.jsx` (if applicable)

---

## 🐛 Common Modifications

### Change Animation Speed

In component CSS files:
```css
transition: all var(--transition-base); /* 0.3s */
transition: all 0.5s ease;              /* Custom */
```

### Adjust Spacing

In `App.css`:
```css
:root {
  --spacing-sm: 1rem;   /* Increase/decrease */
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
}
```

### Modify Breakpoints

In component CSS:
```css
@media (max-width: 768px) { /* Change this value */
  /* Mobile styles */
}
```

---

## 📚 Further Reading

- **React Hooks**: [React Docs - Hooks](https://react.dev/reference/react)
- **Intersection Observer**: [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- **CSS Grid**: [CSS-Tricks Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- **Accessibility**: [WebAIM Guidelines](https://webaim.org/standards/wcag/checklist)

---

**Questions?** Check `README.md` for setup instructions or `CUSTOMIZATION_GUIDE.md` for content updates.
