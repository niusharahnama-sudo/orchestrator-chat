const express = require('express');
const { createGroup, addToGroup, sendMessageToThread } = require('./chat');

const app = express();
app.use(express.json());

// ساخت گروه
app.post('/groups', async (req, res) => {
  try {
    const { title, description, invitees } = req.body;
    const threadId = await createGroup({ title, description, invitees });
    res.json({ threadId });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// اضافه کردن عضو به گروه موجود
app.post('/groups/:threadId/members', async (req, res) => {
  try {
    const result = await addToGroup({
      threadId: Number(req.params.threadId),
      contactIds: req.body.contacts,
    });
    res.json({ ok: true, result });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ارسال پیام
app.post('/groups/:threadId/messages', async (req, res) => {
  try {
    const threadId = Number(req.params.threadId);
    const text = req.body?.text;
    if (!Number.isSafeInteger(threadId) || threadId <= 0 ||
        typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Expected a positive thread ID and non-empty text' });
    }
    const result = await sendMessageToThread({
      threadId,
      messageText: text,
    });
    res.json({ ok: true, result });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = app;
if (require.main === module) app.listen(process.env.PORT || 3000, () => console.log('up'));