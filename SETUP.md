# Quick Setup Guide

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Your portfolio will open at `http://localhost:5173`

### 3. Customize Your Content

Open `src/App.jsx` and replace the example data with your information:

- **PERSONAL_INFO** - Your name, role, contact details
- **BIO** - 3-4 paragraphs about yourself  
- **SKILLS** - Your technical skills grouped by category
- **PROJECTS** - Your 2-4 best projects
- **EDUCATION** - Your degree and university

See **CUSTOMIZATION_GUIDE.md** for detailed instructions.

## 📋 Available Commands

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production (output: /dist folder)
npm run preview  # Preview production build locally
```

## 🎨 What You Get

✅ Modern, professional design  
✅ Fully responsive (mobile, tablet, desktop)  
✅ Smooth animations and interactions  
✅ Accessibility compliant  
✅ SEO optimized  
✅ Ready to deploy  

## 📁 Key Files to Edit

- `src/App.jsx` - All your personal data
- `index.html` - Page title and meta tags
- `public/resume.pdf` - Your resume (add this file)

## 🌐 Deploy Your Portfolio

**Option 1: Vercel (Recommended)**
```bash
npm install -g vercel
vercel
```

**Option 2: Netlify**
1. Run `npm run build`
2. Drag the `dist` folder to [netlify.com/drop](https://app.netlify.com/drop)

**Option 3: GitHub Pages**
```bash
npm install --save-dev gh-pages
# Add deploy script to package.json
npm run deploy
```

## 💡 Pro Tips

- Use **real projects** - link to GitHub repos and live demos
- Keep descriptions **concise and impactful**
- Make sure all links work before deploying
- Test on mobile devices
- Add your resume to the `/public` folder
- Update the favicon in `/public/favicon.svg`

## ❓ Having Issues?

1. **Port already in use**: Vite will auto-select another port
2. **Dependencies not installing**: Try `npm install --force`
3. **Build fails**: Check console for syntax errors in your edits

---

**Need detailed customization help?** → See `CUSTOMIZATION_GUIDE.md`  
**Want to understand the code?** → See `README.md`

**Happy coding! 🚀**
