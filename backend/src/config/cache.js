const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });
const stats = { hits: 0, misses: 0 };
const enabled = () => process.env.CACHE_ENABLED !== 'false';

module.exports = {
  get(key) {
    if (!enabled()) return undefined;
    const v = cache.get(key);
    if (v === undefined) stats.misses++;
    else stats.hits++;
    return v;
  },
  set(key, value) { if (enabled()) cache.set(key, value); },
  del(...keys) { cache.del(keys.flat()); },
  stats() { return { ...stats, keys: cache.keys().length, enabled: enabled() }; },
  flush() { cache.flushAll(); stats.hits = 0; stats.misses = 0; },
};
