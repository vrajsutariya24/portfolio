import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

/**
 * Projects Component (Route: "/projects" or "/projects/:username")
 * Fetches and displays GitHub repositories using REST API
 * 
 * Features:
 * - useParams to get username from URL path parameter
 * - useEffect for API call on component mount or username change
 * - useState for data, loading, error states
 * - Loading spinner during fetch
 * - Error message on failure
 * - Dynamic repository list on success
 * 
 * Usage:
 * - /projects → shows Vrajcharusat24 repos (default)
 * - /projects/octocat → shows octocat repos
 * - /projects/torvalds → shows torvalds repos
 */

// Spinner Component
function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-400">Loading repositories...</p>
    </div>
  )
}

// Error Message Component
function ErrorMessage({ error }) {
  return (
    <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-6 text-center">
      <svg className="w-12 h-12 text-red-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h3 className="text-xl font-bold text-red-400 mb-2">Failed to Load Repositories</h3>
      <p className="text-red-300">{error}</p>
    </div>
  )
}

// Repository List Component
function RepoList({ data }) {
  return (
    <div className="grid grid-cols-1 gap-6">
      {data.map((repo) => (
        <article
          key={repo.id}
          className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all duration-200 hover:shadow-xl hover:shadow-black/20"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-2">{repo.name}</h2>
              <p className="text-slate-300 mb-4 leading-relaxed">
                {repo.description || 'No description provided'}
              </p>

              {/* Repository Stats */}
              <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4">
                {repo.language && (
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-primary-500"></span>
                    <span>{repo.language}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>{repo.stargazers_count}</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>{repo.forks_count}</span>
                </div>
              </div>

              {/* Topics/Tags */}
              {repo.topics && repo.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {repo.topics.slice(0, 5).map((topic, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-500/10 text-primary-400 text-xs rounded-lg border border-primary-500/20"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Repository Icon */}
            <svg className="w-8 h-8 text-slate-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V8a2 2 0 00-2-2h-5L9 4H4zm7 5a1 1 0 10-2 0v1H8a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
            </svg>
          </div>

          {/* GitHub Link */}
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            View on GitHub
          </a>
        </article>
      ))}
    </div>
  )
}

// Main Projects Component
function Projects() {
  // Get username from URL path parameter (default: vrajsutariya24)
  const { username: paramUsername } = useParams()
  const username = paramUsername || 'vrajsutariya24'

  // useState: data, loading, error
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // useEffect: Fetch data on mount or when username changes
  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch repositories from GitHub API using dynamic username
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`)

        if (!response.ok) {
          throw new Error(`User "${username}" not found or API error: ${response.status}`)
        }

        const repos = await response.json()
        setData(repos)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRepositories()
  }, [username]) // Re-fetch when username changes

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">
          {username === 'vrajsutariya24' ? 'My' : `${username}'s`} GitHub Repositories
        </h1>
        <p className="text-slate-400">
          Showing repositories for <span className="font-semibold text-primary-400">@{username}</span>
        </p>
      </div>

      {/* Conditional Rendering */}
      {loading && <Spinner />}
      {error && <ErrorMessage error={error} />}
      {!loading && !error && data.length > 0 && <RepoList data={data} />}
      {!loading && !error && data.length === 0 && (
        <p className="text-center text-slate-400 py-12">No repositories found for @{username}.</p>
      )}
    </div>
  )
}

export default Projects
