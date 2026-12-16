# chat-group

A CommonJS service that uses Express and PodChat to create owner groups, add participants, and send text messages. All requests share one configured chat account.


## Local setup

1. Install Node.js and npm. The local syntax checks used Node.js 26.13.0.
2. From the directory containing `package-lock.json`, run `npm ci` for a clean install.
3. Create or update the local `.env` file with a sandbox token. Preserve any existing credentials.

```dotenv
CHAT_TOKEN=replace_with_your_sandbox_token
PORT=3000
```

`PORT` defaults to 3000. `config.js` loads dotenv and sets the PodChat endpoints, device ID, and application ID. Git ignores local environment files and `node_modules/`.

## Run locally

Run `npm start` or use `npm run dev` to restart on file changes. The `up` log confirms that Express is listening. The first chat operation starts the WebSocket connection. Look for `chat is ready` to confirm SDK readiness.

Keep the service on a trusted network. The routes have no caller authentication or authorization, and the listener does not specify a loopback address.

## Project guide

- [API reference](API.md) describes the declared HTTP requests and responses.
- [Development guide](DEVELOPMENT.md) covers the SDK lifecycle, SDK mappings, and offline checks.
- [Agent instructions](AGENTS.md) cover safe changes and verification.

**`test.js` and `direct.js` attempt to send a message to a hard-coded thread.** Neither is an offline test. There is no `npm test` script.
