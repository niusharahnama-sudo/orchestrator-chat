require('dotenv').config();

module.exports = {
  grantDeviceIdFromSSO: false,
  enableCache: false,
  mapApiKey: 'dummy', 

  socketAddress: 'wss://api.sandpod.ir/ws',
  ssoHost: 'https://sso-sandbox.sandpod.ir',
  platformHost: 'https://sandbox.sandpod.ir/srv/social',
  fileServer: 'https://core.pod.ir',
  podSpaceFileServer: 'https://podspace.sandpod.ir',
  serverName: 'chat-server',

  token: process.env.CHAT_TOKEN,
  protocol: 'websocket',
  wsConnectionWaitTime: 500,
  connectionRetryInterval: 5000,
  connectionCheckTimeout: 10000,
  messageTtl: 24 * 60 * 60,
  reconnectOnClose: true,

  appId: 'node-group-creator',
  typeCode: 'default',
  deviceId: 'node-device-1',

  asyncLogging: {
    onFunction: false,
    onMessageReceive: false,
    onMessageSend: true,
    actualTiming: false,
  },
};