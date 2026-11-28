# Practical 9 - Caching measurements

Implementation: `node-cache`, TTL 60 s, per-user keys (`tasks:<userId>`, `task:<userId>:<id>`).
Invalidated on every POST / PUT / DELETE. Hit/miss counters at `GET /api/debug/cache-stats`.
Responses carry an `X-Cache: HIT | MISS` header.

## How to measure
1. Start the API with `CACHE_ENABLED=false`, send `GET /tasks` 3 times in Postman, note the **Time** value.
2. Restart with `CACHE_ENABLED=true`. First request is a MISS; send it 3 more times (HITs).
3. Add 50+ tasks first so the difference is visible.

## Results (fill in with YOUR numbers)

| Reading | Uncached (ms) | Cached (ms) |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| Average | | |

## Answers
- **Why invalidate on writes?** Otherwise users would see stale data until the TTL expires.
- **Reasonable TTL?** 30-60 s for a task list: short enough that staleness is rarely noticed, long enough to absorb repeated reads. Longer TTL = faster but staler; shorter = fresher but fewer hits.
- **Why not for multi-server?** `node-cache` lives in one process's memory. Each instance would have its own cache, so a write handled by instance A would not invalidate instance B's cache. Use a shared store such as Redis.
