# Quick Customization Guide

This guide will help you personalize your portfolio with your actual information.

## 🚀 Essential Updates (Do These First!)

### 1. Add Your Contact Information

Open `src/App.jsx` and update lines 14-21:

```javascript
const PERSONAL_INFO = {
  name: 'Vraj Sutariya',
  role: 'AIML Student | 3rd Year',
  institution: 'Charotar University of Science & Technology',
  tagline: '3rd year AIML student building full-stack + AI projects',
  email: 'vraj.sutariya@example.com',           // ← Replace with YOUR email
  github: 'https://github.com/vrajsutariya',    // ← Replace with YOUR GitHub
  linkedin: 'https://linkedin.com/in/vrajsutariya',  // ← Replace with YOUR LinkedIn
  resume: '/resume.pdf',                         // Make sure to add resume.pdf to /public folder
}
```

### 2. Add Your Project Links

In `src/App.jsx`, find the `PROJECTS` array (around line 63) and add your actual links:

**For IdeaValidator:**
```javascript
{
  id: 1,
  title: 'IdeaValidator',
  // ... existing fields ...
  githubLink: 'https://github.com/vrajsutariya/ideavalidat
or',  // ← Add your repo link
  liveLink: 'https://ideavalidat or.vercel.app',           // ← Add your demo link
}
```

**For Smart Classroom:**
```javascript
{
  id: 2,
  title: 'Smart Classroom & Lab Electronic Management System',
  // ... existing fields ...
  githubLink: 'https://github.com/vrajsutariya/smart-classroom',  // ← Add your repo link
  liveLink: 'https://smart-classroom-demo.com',                   // ← Add your demo link (if available)
}
```

### 3. Add Your Resume

1. Save your resume as `resume.pdf`
2. Place it in the `/public` folder (not `/src`)
3. The download link will automatically work

## 📝 Optional Customizations

### Update Your Bio

In `src/App.jsx` (line 23), modify the bio text:

```javascript
const BIO = `Your custom bio here. Keep it honest and student-appropriate.`
```

### Modify Skills

In `src/App.jsx` (lines 25-61), update the `SKILLS` object:

```javascript
const SKILLS = {
  'Frontend': [
    'Add your skills here',
    // Remove what you don't know
  ],
  'Backend': [
    // Same here
  ],
  // You can add or remove entire categories
}
```

### Change Logo Initials

In `src/components/NavBar.jsx` (around line 54):

```javascript
<span className="text-accent-400">&lt;</span>
<span className="group-hover:text-primary-400 transition-colors">VS</span>  {/* Change to your initials */}
<span className="text-accent-400">/&gt;</span>
```

### Add More Projects

If you have more than 2 projects, add them to the `PROJECTS` array in `src/App.jsx`:

```javascript
const PROJECTS = [
  // ... existing projects ...
  {
    id: 3,
    title: 'Your New Project',
    tagline: 'One-line description',
    description: 'Detailed description of what it does and why it matters.',
    standoutFeature: 'What makes this project special or unique',
    techStack: ['Tech', 'Stack', 'Used'],
    deployment: 'Where and how it's deployed',
    githubLink: 'https://github.com/...',
    liveLink: 'https://demo.com',
    teamProject: false,  // true if built with teammates
  },
]
```

## 🎨 Advanced Customization

### Change Color Scheme

Edit `tailwind.config.js` (lines 7-26) to change colors:

```javascript
colors: {
  primary: {
    // Change these blue values to your preferred color
    500: '#0ea5e9',  // Main color
    600: '#0284c7',  // Darker shade
    // ... etc
  },
  accent: {
    // Change these amber values
    400: '#f59e0b',  // Main accent
    // ... etc
  },
}
```

**Tip:** Use [Tailwind Color Generator](https://uicolors.app/create) to generate a full palette from one color.

### Modify Animations

In `tailwind.config.js` (lines 34-45), you can:
- Change animation duration
- Add new animations
- Modify keyframes

## ✅ Pre-Deploy Checklist

Before deploying your portfolio:

- [ ] Updated email in `PERSONAL_INFO`
- [ ] Updated GitHub link in `PERSONAL_INFO`
- [ ] Updated LinkedIn link in `PERSONAL_INFO`
- [ ] Added GitHub links for both projects
- [ ] Added live demo links (if available)
- [ ] Placed `resume.pdf` in `/public` folder
- [ ] Changed logo initials in NavBar component
- [ ] Updated bio if needed
- [ ] Verified skills list is accurate
- [ ] Tested locally with `npm run dev`
- [ ] All links work correctly
- [ ] Checked mobile responsiveness in browser DevTools

## 🧪 Testing Your Changes

```bash
# Start development server
npm run dev

# Open http://localhost:5173 (or next available port)
```

**What to check:**
1. Click all navigation links (should smooth scroll)
2. Click all external links (should open in new tabs)
3. Click email button (should open mail client)
4. Test resume download link
5. Check GitHub and LinkedIn links work
6. Resize browser window to test responsiveness
7. Use Tab key to test keyboard navigation

## 🚀 Ready to Deploy?

Once you've customized everything:

```bash
# Build for production
npm run build

# The dist/ folder contains your deployable site
```

See the main README.md for deployment instructions (Vercel, Netlify, GitHub Pages).

## ❓ Need Help?

**Common Issues:**

1. **Links not working?**
   - Make sure URLs start with `https://`
   - Check for typos in `PERSONAL_INFO` object

2. **Resume not downloading?**
   - Verify file is named exactly `resume.pdf`
   - Check it's in `/public` folder (not `/src`)

3. **Changes not showing?**
   - Save the file after editing
   - Refresh browser (Ctrl+R or Cmd+R)
   - Check browser console for errors (F12)

4. **Build fails?**
   - Run `npm install` first
   - Check for syntax errors in your changes
   - Make sure all strings are properly quoted

---

**That's it! You're ready to make this portfolio yours.** 🎉

**Remember:** This is a student portfolio. Keep it honest, showcase real work, and don't use corporate marketing language.
