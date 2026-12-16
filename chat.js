const Chat = require('podchat');
const config = require('./config');

let instance;

function getChat() {
    if (instance) return instance;

    const chat = new Chat(config);

    const ready = new Promise((resolve, reject) => {
        const timer = setTimeout(
            () => reject(new Error('chatReady timeout (توکن یا آدرس‌ها رو چک کن)')),
            30000
        );
        chat.on('chatReady', () => {
            clearTimeout(timer);
            console.log('chat is ready');
            resolve();
        });
        chat.on('error', (e) => console.error('chat error:', e));
    });

    instance = { chat, ready };
    return instance;
}

async function createGroup({ title, description = '', invitees = [] }) {
    const { chat, ready } = getChat();
    await ready;

    return new Promise((resolve, reject) => {
        chat.createThread(
            {
                title,
                type: 'OWNER_GROUP',
                description,
                invitees, // [{ id, idType }]
            },
            (res) => {
                if (res?.hasError) {
                    return reject(new Error(res.errorMessage || 'Thread creation failed'));
                }
                const id = res?.result?.thread?.id;
                id != null ? resolve(id) : reject(new Error('Thread creation failed'));
            }
        );
    });
}
async function addToGroup({ threadId, contactIds, usernames }) {
    const { chat, ready } = getChat();
    await ready;

    return new Promise((resolve, reject) => {
        chat.addParticipants(
            {
                threadId,
                contactIds,
                usernames,
            },
            (res) => {
                if (res?.hasError) {
                    return reject(new Error(res.errorMessage || 'Add participant failed'));
                }
                resolve(res.result);
            }
        );
    });
}

async function sendMessageToThread({ threadId, messageText }) {
    const id = Number(threadId);
    if (!Number.isSafeInteger(id) || id <= 0 ||
        typeof messageText !== 'string' || !messageText.trim()) {
        throw new TypeError('Expected a positive thread ID and non-empty messageText');
    }
    const { chat, ready } = getChat();
    await ready;

    let timer;
    try {
        return await new Promise((resolve, reject) => {
            timer = setTimeout(() => reject(new Error('send timeout')), 15000);
            chat.sendTextMessage(
                { threadId: id, textMessage: messageText },
                { onSent: resolve }
            );
        });
    } finally {
        clearTimeout(timer);
    }
}

module.exports = { getChat, createGroup, addToGroup, sendMessageToThread };
