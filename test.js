process.on('uncaughtException', (e) => console.error('UNCAUGHT:', e.message));
process.on('unhandledRejection', (e) => console.error('REJECTION:', e));

const { sendMessageToThread } = require('./chat');

sendMessageToThread({
  threadId: 3910953,
  messageText: 'hello 123', // رشته، نه آرایه
})
  .then((r) => { console.log('sent:', r); process.exit(0); })
  .catch((e) => { console.error('FAILED:', e.message); process.exit(1); });