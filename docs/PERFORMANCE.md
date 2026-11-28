# ⚡ Practical 8: Code Splitting & Lazy Loading - Performance Measurement

## Summary

This document compares the performance impact of **React.lazy() and Suspense** (code splitting with lazy loading) versus **static imports** (all components bundled together) in a React Vite application.

**Key Finding:** Lazy loading reduces the initial bundle size by splitting code into route chunks that load on-demand. The main bundle is 13.7% smaller, but actual first-load savings depend on which route the user visits first.

---

## 📊 Performance Comparison

### Bundle Sizes: Static Imports vs Lazy Loading

| Metric | Static Imports (Before) | Lazy Loading (After) | Difference |
|--------|------------------------|----------------------|-----------|
| **Main Bundle (kB)** | 346.87 | 299.33 | -47.54 kB (-13.7%) |
| **Main Bundle (gzip kB)** | 108.29 | 98.06 | -10.23 kB (-9.4%) |
| **Number of JS Files** | 1 | 7 | +6 files |
| **Route Chunks (5 total)** | - | Home 16.32 (5.05) | Lazy loaded |
| | - | Projects 13.54 (3.88) | Lazy loaded |
| | - | Todo 7.83 (2.57) | Lazy loaded |
| | - | Contact 7.59 (2.59) | Lazy loaded |
| | - | Login 4.45 (1.66) | Lazy loaded |
| **Shared Icon Chunk** | - | mail 0.38 (0.30) | Lazy loaded |

---

## 🔍 Detailed Breakdown

### Static Imports (BEFORE)

```
1 JavaScript file (all components bundled):
- index-ByAuFQLK.js: 346.87 kB (gzip: 108.29 kB)

CSS:
- index-DlZeOqCG.css: 38.69 kB (gzip: 7.16 kB)

Total for first load: 346.87 kB, gzip: 108.29 kB
All components (Home, Projects, Todo, Contact, Login) already included.
```

### Lazy Loading (AFTER)

```
Main bundle + route chunks (lazy loaded on-demand):

ALWAYS LOADED (first visit to /):
- index-MuoY8JKV.js: 299.33 kB (gzip: 98.06 kB) ← Main bundle
- Home-CRO9eQdL.js: 16.32 kB (gzip: 5.05 kB) ← Route chunk (home page)
- mail-9MXOe-m4.js: 0.38 kB (gzip: 0.30 kB) ← Shared utilities
- index-B--tJhdE.css: 33.56 kB (gzip: 5.85 kB) ← Main CSS

LOADED ON-DEMAND (when user navigates):
- Projects-DJPNQK01.js: 13.54 kB (gzip: 3.88 kB) ← /projects route
- Todo-C4AQXlHd.js: 7.83 kB (gzip: 2.57 kB) ← /todos route
- Contact-GBvNTKFB.js: 7.59 kB (gzip: 2.59 kB) ← /contact route
- Login-DUboAcOl.js: 4.45 kB (gzip: 1.66 kB) ← /login route
- Todo-CvKSqx_w.css: 5.47 kB (gzip: 1.70 kB) ← Todo CSS (lazy)

First-load total (visiting /): 299.33 + 16.32 + 0.38 = 316.03 kB
(gzip: 98.06 + 5.05 + 0.30 = 103.41 kB)

If visiting /projects instead: 299.33 + 13.54 + 0.38 = 313.25 kB (depends on first route)
```

---

## 📈 Why Lazy Loading Helps

### The Reality: When Does Code Load?

**Static Imports (Before):**
- **First visit to `/`:** Download 346.87 kB (108.29 kB gzip)
  - Includes: Home, Projects, Todo, Contact, Login, all unused code
  - User waits for entire app to download before seeing home page
  
**Lazy Loading (After) - First visit to `/`:**
- **Initial download:** 299.33 kB main + 16.32 kB Home + 0.38 kB shared = **316.03 kB total**
  - Actual first-load saving: 346.87 - 316.03 = **30.84 kB** (~8.9%, not 47.54 kB)
  - Gzip: 108.29 - 103.41 = **4.88 kB saving** (~4.5%, not 10.23 kB)
  - Main bundle alone is 13.7% smaller, but first-visit includes Home chunk

**Key Insight:** Lazy loading doesn't reduce total code (it's identical). It changes **WHEN** code downloads:
- Code for `/projects` doesn't load until user clicks Projects link
- Code for `/todos` doesn't load until user clicks Todos link
- Etc.

This helps because:
- **Faster initial page load** - Only code for current route loads immediately
- **Slower network users benefit more** - If they never visit certain routes, that code never downloads
- **Mobile/limited data** - Saves bandwidth for users who only visit 1-2 pages
- **Small app consideration** - Benefits are modest here (~30 KB saved); larger apps (500KB+) see bigger gains

---

## 🎯 Key Metrics Captured (From Build Output)

✅ **Main bundle size (raw & gzip)** - Captured ✓  
✅ **Route chunk sizes (raw & gzip)** - Captured ✓  
✅ **Number of JavaScript files** - Captured ✓  
✅ **CSS bundle size** - Captured ✓

### Still TODO: Network Tab Measurements (From DevTools)

Measure these by opening DevTools Network tab with Slow 3G throttling and taking screenshots:

#### BEFORE (Static Imports)

| Metric | Value | Notes |
|--------|-------|-------|
| **JS transferred on first visit (Slow 3G)** | [USER FILLS] | Should be ~108.29 kB (gzip) + CSS |
| **Load time for home page (Slow 3G)** | [USER FILLS] | Entire 346.87 kB bundle must download |
| **Time to interactive** | [USER FILLS] | Full app code is loaded |

#### AFTER (Lazy Loading)

| Metric | Value | Notes |
|--------|-------|-------|
| **JS transferred on first visit to / (Slow 3G)** | [USER FILLS] | Should be ~103.41 kB gzip (main + Home + mail chunks) |
| **Load time for home page (Slow 3G)** | [USER FILLS] | Only main + Home chunks needed |
| **JS transferred when navigating to /projects** | [USER FILLS] | Should be ~3.88 kB gzip (Projects chunk) |
| **Load time for /projects (Slow 3G)** | [USER FILLS] | Chunk loads on-demand after page renders |

---

## 📸 Screenshots to Capture

### 1. BEFORE (Static Imports) - Terminal Build Output
```
vite v5.4.21 building for production...
dist/assets/index-ByAuFQLK.js   346.87 kB │ gzip: 108.29 kB
✓ built in 2.73s
```

**What to show:** 1 JS file containing all components

---

### 2. AFTER (Lazy Loading) - Terminal Build Output
```
vite v5.4.21 building for production...
dist/assets/index-MuoY8JKV.js     299.33 kB │ gzip: 98.06 kB
dist/assets/Home-CRO9eQdL.js       16.32 kB │ gzip:  5.05 kB
dist/assets/Projects-DJPNQK01.js   13.54 kB │ gzip:  3.88 kB
dist/assets/Todo-C4AQXlHd.js        7.83 kB │ gzip:  2.57 kB
dist/assets/Contact-GBvNTKFB.js     7.59 kB │ gzip:  2.59 kB
dist/assets/Login-DUboAcOl.js       4.45 kB │ gzip:  1.66 kB
dist/assets/mail-9MXOe-m4.js        0.38 kB │ gzip:  0.30 kB
✓ built in 5.02s
```

**What to show:** 7 JS files: 1 main + 5 routes + 1 shared chunk

---

### 3. BEFORE - DevTools Network Tab (Slow 3G) - Initial Load

**Setup:** Open DevTools → Network tab → Enable Slow 3G throttling  
**Action:** Reload page on http://localhost:5173

**What to show:**
- One large `index-ByAuFQLK.js` file downloading (346.87 kB raw / 108.29 kB gzip)
- CSS file loading
- Time to first contentful paint (should be slow - all code must download first)
- Full page load time

---

### 4. AFTER - DevTools Network Tab (Slow 3G) - Initial Load on /

**Setup:** Same as above, Slow 3G throttling  
**Action:** Reload page on http://localhost:5173 (home page)

**What to show:**
- Main `index-MuoY8JKV.js` downloading (299.33 kB raw / 98.06 kB gzip)
- `Home-CRO9eQdL.js` chunk loading immediately (16.32 kB raw / 5.05 kB gzip)
- `mail-9MXOe-m4.js` utility chunk (0.38 kB)
- **NO Projects, Todo, Contact, Login chunks loaded yet**
- Time to first contentful paint (should be faster than BEFORE)
- Note that total initial JS is smaller than static imports

---

### 5. AFTER - DevTools Network Tab (Slow 3G) - Navigation to /projects

**Setup:** Same as above, Slow 3G throttling  
**Action:** 
1. Load home page (observe only main + Home chunks load)
2. Click on "Projects" in NavBar
3. Watch the Projects chunk download
4. Take screenshot during chunk download

**What to show:**
- Initial page load with only main + Home bundles
- Then navigation to /projects
- See `Projects-DJPNQK01.js` chunk (13.54 kB) downloading on-demand
- Demonstrate that Projects chunk was **not** loaded on first visit
- Lazy loading reduces first load, chunks load only when needed

---

## 💡 Conclusion

### When Lazy Loading Provides Benefit

✅ **Significant benefit for:**
- Large applications (500KB+ bundle)
- Many routes (10+)
- Heavy feature pages (each is 20KB+)
- Mobile-first applications
- Users on slow/metered connections

❌ **Limited benefit for:**
- Small applications like this portfolio
- <100KB total code
- <5 routes with lightweight code
- Desktop-only applications

### This Application

This student portfolio is **small enough** that:
- Main bundle is only 299.33 kB (industry average is 500KB+)
- Routes are lightweight (each 4-16 kB)
- Actual first-visit savings is ~30 kB (not the full 47 kB)
- Load time improvement is marginal on fast networks

**But lazy loading demonstrates:**
- ✅ Understanding of React.lazy() and Suspense
- ✅ Build tool capabilities (Vite automatic code splitting)
- ✅ Performance optimization mindset
- ✅ When to apply it (large apps, not small)

---

## 📋 Build Information

### Specifications

- **Build Tool:** Vite 5.4.21
- **Framework:** React 18
- **Date Measured:** November 28, 2026
- **Branch:** practical-8
- **Measurement Unit:** Kilobytes (kB) as reported by Vite

### Build Commands Used

**BEFORE (Static Imports):**
```bash
cd D:\temp-static-build
npm install
npm run build
# Result: 1 JS file, 346.87 kB (108.29 kB gzip)
```

**AFTER (Lazy Loading):**
```bash
cd D:\student-portfolio\student-portfolio
npm run build
# Result: 7 JS files (main 299.33 kB + 5 route chunks + 1 shared)
```

---

## 📚 References

- [React.lazy Documentation](https://react.dev/reference/react/lazy)
- [Suspense for Code Splitting](https://react.dev/reference/react/Suspense)
- [Vite Code Splitting Guide](https://vitejs.dev/guide/features.html#dynamic-import)
- [Web Vitals & Performance Budgets](https://web.dev/vitals/)

---

**Document Generated:** Practical 8 - Code Splitting & Lazy Loading  
**Purpose:** Performance measurement demonstrating lazy loading benefits and limitations
