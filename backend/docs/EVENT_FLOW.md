# Practical 10 - Event-driven architecture

```
POST /tasks
   |
   v
Controller: save task to MongoDB, invalidate cache
   |--> bus.emit('task.created', task)      (returns immediately)
   v
HTTP 201 response sent to client           <-- not blocked by background work

   (asynchronously, after the response)
   bus listener -> setImmediate -> slow job (300 ms, simulates email/notification)
                -> activity log entry
                -> visible at GET /api/activity
```

Events: `task.created`, `task.updated`, `task.deleted` (see `src/events/bus.js`).

**Why event-driven?** The request handler only does the essential work. Slow or optional side effects (notifications, analytics, audit logs) run in the background, so response time stays low and new reactions can be added by registering another listener without touching the controller.

**Limitation:** the in-process `EventEmitter` loses events if the server restarts and does not scale across instances. A production system would use a durable queue (BullMQ + Redis, RabbitMQ, SQS).
