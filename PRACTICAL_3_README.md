# Practical 3: REST API Integration with useEffect

## Student Information
- **Name:** Vraj Sutariya
- **Course:** B.Tech AIML
- **University:** Charotar University of Science & Technology
- **Subject:** Advanced Web Development Frameworks (ITUE301)

## Objective
Integrate a public REST API (GitHub API) into the portfolio application to fetch and display repositories dynamically, implementing loading states, error handling, and conditional rendering.

## Architecture

```
Projects.jsx
├── useEffect() → triggers fetch on mount
├── useState: data, loading, error
├── [loading] → <Spinner />
├── [error] → <ErrorMessage />
└── [success] → <RepoList data={data} />
```

## Component Structure

### Main Component: Projects.jsx

**State Management (useState):**
```javascript
const [data, setData] = useState([])        // Stores repository data
const [loading, setLoading] = useState(true) // Loading indicator
const [error, setError] = useState(null)     // Error message
```

**Side Effect (useEffect):**
```javascript
useEffect(() => {
  fetchRepositories()
}, []) // Runs once on component mount
```

**Conditional Rendering:**
- **Loading:** Shows `<Spinner />` component
- **Error:** Shows `<ErrorMessage error={error} />` component
- **Success:** Shows `<RepoList data={data} />` component
- **Empty:** Shows "No repositories found" message

## Sub-Components

### 1. Spinner Component
**Purpose:** Loading indicator during API call

**Features:**
- Animated spinning circle
- "Loading repositories..." text
- CSS animation using Tailwind

**Implementation:**
```javascript
function Spinner() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 border-4 border-primary-500 
                      border-t-transparent rounded-full animate-spin">
      </div>
      <p>Loading repositories...</p>
    </div>
  )
}
```

### 2. ErrorMessage Component
**Purpose:** Display error when API call fails

**Props:**
- `error` (string) - Error message to display

**Features:**
- Red color scheme for errors
- Error icon (exclamation mark)
- Clear error message

**Implementation:**
```javascript
function ErrorMessage({ error }) {
  return (
    <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-6">
      <svg>/* Error icon */</svg>
      <h3>Failed to Load Repositories</h3>
      <p>{error}</p>
    </div>
  )
}
```

### 3. RepoList Component
**Purpose:** Display list of repositories

**Props:**
- `data` (array) - Array of repository objects

**Features:**
- Maps through repository array
- Displays for each repo:
  - Repository name
  - Description
  - Programming language
  - Star count
  - Fork count
  - Topics/tags
  - GitHub URL link

**Implementation:**
```javascript
function RepoList({ data }) {
  return (
    <div className="grid grid-cols-1 gap-6">
      {data.map((repo) => (
        <article key={repo.id}>
          <h2>{repo.name}</h2>
          <p>{repo.description}</p>
          <a href={repo.html_url}>View on GitHub</a>
        </article>
      ))}
    </div>
  )
}
```

## API Integration Details

### API Used
**GitHub REST API v3**
- Endpoint: `https://api.github.com/users/Vrajcharusat24/repos`
- Method: GET
- No authentication required for public repos

### API Parameters
```javascript
?sort=updated        // Sort by most recently updated
&per_page=10        // Limit to 10 repositories
```

### Fetch Implementation
```javascript
const fetchRepositories = async () => {
  try {
    setLoading(true)
    setError(null)

    const response = await fetch(
      'https://api.github.com/users/Vrajcharusat24/repos?sort=updated&per_page=10'
    )

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }

    const repos = await response.json()
    setData(repos)
  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
}
```

## Data Structure

### Repository Object (from GitHub API)
```javascript
{
  id: 123456,
  name: "repository-name",
  description: "Repository description",
  html_url: "https://github.com/Vrajcharusat24/repository-name",
  language: "JavaScript",
  stargazers_count: 5,
  forks_count: 2,
  topics: ["react", "javascript", "web"]
}
```

## State Flow Diagram

```
Component Mount
    ↓
useEffect runs
    ↓
setLoading(true) ────────→ [Show Spinner]
    ↓
API Fetch
    ↓
Success? ──No──→ setError(message) ──→ [Show ErrorMessage]
    ↓
   Yes
    ↓
setData(repos) ──→ setLoading(false) ──→ [Show RepoList]
```

## Key Concepts Demonstrated

### ✅ useEffect Hook
- **Purpose:** Side effects (API calls, subscriptions)
- **When:** Runs after component render
- **Cleanup:** Return function for cleanup (not needed here)
- **Dependencies:** Empty array `[]` = run once on mount

### ✅ Async/Await with Fetch
- **async function:** Allows use of await keyword
- **await fetch():** Waits for API response
- **await .json():** Waits for JSON parsing
- **try/catch:** Error handling for network failures

### ✅ Conditional Rendering
- **Loading state:** `{loading && <Spinner />}`
- **Error state:** `{error && <ErrorMessage />}`
- **Success state:** `{!loading && !error && <RepoList />}`
- **Empty state:** Check data.length === 0

### ✅ Component Composition
- **Main component:** Projects (orchestrates everything)
- **UI components:** Spinner, ErrorMessage, RepoList
- **Props:** Pass data and error messages down
- **Separation of concerns:** Each component has single responsibility

## Testing Scenarios

### 1. Normal Flow (Success)
1. Navigate to `/projects`
2. See spinner for 1-2 seconds
3. Repositories appear with data
4. Click "View on GitHub" links

### 2. Error Handling
**Test by:**
- Turning off internet
- Changing username to invalid one
- See error message displayed

### 3. Empty State
**Test by:**
- Using GitHub username with no repos
- See "No repositories found" message

### 4. Loading State
**Test by:**
- Refresh page while on /projects
- Observe spinner animation
- Should show until data loads

## Requirements Checklist

- [x] REST API integrated (GitHub API)
- [x] Projects page used as integration point
- [x] useEffect for API call on mount
- [x] useState for data state
- [x] useState for loading state
- [x] useState for error state
- [x] Loading spinner component
- [x] Error message component
- [x] Success component (RepoList)
- [x] Display repository name
- [x] Display repository URL
- [x] Conditional rendering based on states

## Additional Features Implemented

Beyond requirements:
- Repository description
- Programming language indicator
- Star and fork counts
- Topics/tags display
- Hover effects on cards
- Repository icon
- Animated spinner
- Responsive design
- Sorted by most recent

## Code Quality

### Best Practices Used:
- ✅ Async/await for readability
- ✅ Error handling with try/catch
- ✅ finally block for cleanup
- ✅ Component separation
- ✅ Meaningful state names
- ✅ Comments explaining logic
- ✅ Proper cleanup with setLoading(false)

### Performance Considerations:
- ✅ Empty dependency array (runs once)
- ✅ Limit API results (per_page=10)
- ✅ No unnecessary re-renders
- ✅ Key prop on mapped items

## How to Run

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Test
1. Go to: http://localhost:5173/projects
2. Watch loading spinner
3. See repositories load
4. Click GitHub links to verify URLs work

## Troubleshooting

### If repositories don't load:
1. Check internet connection
2. Verify GitHub username is correct
3. Check browser console for errors
4. GitHub API has rate limit (60 requests/hour unauthenticated)

### If spinner shows forever:
1. Check console for errors
2. Verify API endpoint is correct
3. Check network tab in DevTools

## Technologies Used

- **React 18** - UI library
- **useEffect Hook** - Side effects/API calls
- **useState Hook** - State management
- **Fetch API** - HTTP requests
- **GitHub REST API v3** - Data source
- **Async/Await** - Asynchronous programming
- **TailwindCSS** - Styling
- **React Router** - Navigation

## Build Status

```
✅ Build successful
CSS: 15.92 KB (3.78 KB gzipped)
JS:  194.87 KB (63.01 KB gzipped)
```

## Learning Outcomes Achieved

1. ✅ Integrated external REST API
2. ✅ Implemented useEffect for data fetching
3. ✅ Managed loading/error/success states
4. ✅ Created reusable UI components
5. ✅ Implemented conditional rendering
6. ✅ Handled async operations with try/catch
7. ✅ Displayed dynamic data from API
8. ✅ Added proper error handling
9. ✅ Created loading indicators
10. ✅ Composed components effectively

## Key Differences from Practical 2

| Practical 2 | Practical 3 |
|------------|-------------|
| Hardcoded project data | Dynamic data from API |
| Static display | Loading/error states |
| No network calls | HTTP requests with fetch |
| No useEffect | useEffect for side effects |
| Simple useState | Multiple coordinated states |

---

**Submitted by:** Vraj Sutariya  
**Date:** July 19, 2026  
**Practical:** 3 - REST API Integration with useEffect
