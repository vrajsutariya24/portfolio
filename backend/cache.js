/**
 * Cache Module - In-Memory Caching with node-cache
 * Practical 9: Server-side caching and performance optimization
 * 
 * Features:
 * - In-memory caching with TTL (Time-To-Live)
 * - Cache hit/miss tracking
 * - Debug endpoint for cache statistics
 * - Used for optimizing GET requests
 */

const NodeCache = require('node-cache');

// Initialize cache with 60 second TTL
const cache = new NodeCache({ stdTTL: 60 });

// Cache statistics tracking
let cacheStats = {
  hits: 0,
  misses: 0,
  totalRequests: 0
};

/**
 * Get value from cache
 * @param {string} key - Cache key
 * @returns {any} Cached value or undefined
 */
function get(key) {
  const value = cache.get(key);
  
  if (value) {
    cacheStats.hits++;
  } else {
    cacheStats.misses++;
  }
  cacheStats.totalRequests++;
  
  return value;
}

/**
 * Set value in cache
 * @param {string} key - Cache key
 * @param {any} value - Value to cache
 * @param {number} ttl - Time to live (seconds), optional
 */
function set(key, value, ttl = 60) {
  cache.set(key, value, ttl);
}

/**
 * Delete single cache key
 * @param {string} key - Cache key to delete
 */
function del(key) {
  cache.del(key);
}

/**
 * Delete multiple cache keys
 * @param {string[]} keys - Array of cache keys to delete
 */
function delMultiple(keys) {
  cache.del(keys);
}

/**
 * Clear all cache
 */
function clear() {
  cache.flushAll();
  cacheStats = { hits: 0, misses: 0, totalRequests: 0 };
}

/**
 * Get cache statistics for debugging
 * @returns {object} Cache hit/miss statistics
 */
function getStats() {
  const hitRate = cacheStats.totalRequests > 0 
    ? ((cacheStats.hits / cacheStats.totalRequests) * 100).toFixed(2)
    : 0;
  
  return {
    hits: cacheStats.hits,
    misses: cacheStats.misses,
    totalRequests: cacheStats.totalRequests,
    hitRate: `${hitRate}%`,
    keys: cache.keys(),
    keysCount: cache.keys().length
  };
}

/**
 * Reset statistics
 */
function resetStats() {
  cacheStats = { hits: 0, misses: 0, totalRequests: 0 };
}

module.exports = {
  get,
  set,
  del,
  delMultiple,
  clear,
  getStats,
  resetStats
};
