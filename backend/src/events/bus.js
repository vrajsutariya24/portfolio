// Practical 10 - event-driven architecture.
// Controllers emit events and return immediately; handlers run asynchronously.
const EventEmitter = require('events');

const bus = new EventEmitter();
const activity = []; // recent activity feed (in-memory, newest first)
const MAX = 50;

const record = (entry) => {
  activity.unshift({ ...entry, at: new Date().toISOString() });
  if (activity.length > MAX) activity.pop();
};

// Simulated slow background job (e.g. sending an email / notification)
const slowJob = () => new Promise((r) => setTimeout(r, 300));

bus.on('task.created', (task) => {
  setImmediate(async () => {
    await slowJob();
    record({ event: 'task.created', taskId: String(task._id), title: task.title, user: String(task.user), note: 'notification processed' });
  });
});
bus.on('task.updated', (task) => {
  setImmediate(() => record({ event: 'task.updated', taskId: String(task._id), title: task.title, user: String(task.user) }));
});
bus.on('task.deleted', (task) => {
  setImmediate(() => record({ event: 'task.deleted', taskId: String(task._id), title: task.title, user: String(task.user) }));
});

module.exports = { bus, getActivity: (userId) => activity.filter((a) => a.user === String(userId)) };
