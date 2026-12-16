process.on('uncaughtException', (e) => console.error('UNCAUGHT:', e.message));
process.on('unhandledRejection', (e) => console.error('REJECTION:', e));

const { getChat } = require('./chat');

(async () => {
  const { chat, ready } = getChat();
  await ready;

  const params = {
    threadId: 3910953,
    textMessage: 'hello 123',
  };
  console.log('PARAMS:', JSON.stringify(params));

  chat.sendTextMessage(params, {
    onSent: (res) => {
      console.log('ONSENT:', JSON.stringify(res));
      process.exit(0);
    },
  });
})();