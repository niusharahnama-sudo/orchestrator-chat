# Working in chat-group

- Read [README.md](README.md) and [DEVELOPMENT.md](DEVELOPMENT.md) for the current startup and integration issues. Keep the docs in sync when fixing them.
- Follow the existing CommonJS structure. Keep HTTP parsing in `index.js`, PodChat calls in `chat.js`, and connection settings in `config.js`.
- Trace route changes through the exported function name, argument fields, SDK payload, and callback. Update [API.md](API.md) when the HTTP contract changes.
- Keep tokens out of code, logs, examples, and commits. Leave local `.env` values intact.
- Run `node --check` on changed JavaScript files and report any remaining startup failure. Use mocks for behavioral checks. There is no automated test script yet.
- Treat `node test.js`, `node direct.js`, and HTTP POST requests as live operations. Only run them with authorization for the target account and thread.
