const test = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const sdk = require.resolve('podchat');
const calls = [];
require.cache[sdk] = { loaded: true, exports: class extends EventEmitter {
  constructor() {
    super();
    queueMicrotask(() => this.emit('chatReady'));
  }
  createThread(params, cb) {
    cb({ result: { thread: { id: 42 } } });
  }
  sendTextMessage(params, cb) {
    calls.push(params);
    cb.onSent({ id: calls.length });
  }
}};
const app = require('./index');
async function invoke(path, body) {
  const route = app.router.stack.find(layer => layer.route?.path === path).route;
  const res = {
    code: 200,
    status(code) { this.code = code; return this; },
    json(data) { this.data = data; }
  };
  await route.stack[0].handle({ params: { threadId: '42' }, body }, res);
  return res;
}
test('create group and preserve each message through SDK acknowledgement', async () => {
  assert.deepEqual((await invoke('/groups', { title: 'Demo' })).data, { threadId: 42 });
  const path = '/groups/:threadId/messages';
  for (const text of [' سلام 🌱 ', 'line 1\nline 2']) {
    const res = await invoke(path, { text });
    assert.deepEqual(calls.at(-1), { threadId: 42, textMessage: text });
    assert.deepEqual(res.data, { ok: true, result: { id: calls.length } });
  }
  for (const text of [undefined, null, '', '  ', 1, []]) {
    assert.equal((await invoke(path, { text })).code, 400);
  }
  assert.equal(calls.length, 2);
});
