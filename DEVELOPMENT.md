# Development guide

## Request lifecycle

1. `index.js` loads the wrappers from `chat.js`, which imports `config.js`. Configuration is read at module load.
2. The first call to `getChat()` creates a PodChat client and caches it with a readiness promise. Concurrent callers share the same promise.
3. `chatReady` resolves the promise. SDK error events are logged. After 30 seconds without readiness, the promise rejects and stays cached. Restart the process after correcting the token or endpoint settings. A later connection event cannot resolve an already rejected promise.
4. Once ready, the wrappers convert SDK callbacks into promises. Creation and membership have no application-level callback timeout. Sending starts a separate 15-second timer and resolves on `onSent`. A timeout leaves the send outcome uncertain. Check the thread before retrying.

## SDK mappings

One Express app maps text to messageText and then to PodChat textMessage. Omit messageType to use the default TEXT. The SDK calls toUpperCase on explicit types. The member route maps contacts to contactIds.

Before public deployment add authentication, group authorization, validation for groups and members, and safe error reporting. Initialization recovery and callback timeouts for creation and membership remain open.

## Offline verification

From the project root in PowerShell, check dependencies and parse each source file without running it.

```powershell
npm.cmd ls --depth=0
Get-ChildItem -File -Filter *.js | ForEach-Object {
    node --check $_.FullName
    if ($LASTEXITCODE -ne 0) { throw "Syntax error in $($_.Name)" }
}
```

Run node --test offline.test.js for mocked route checks.

## Regression tests to add

Use a fake SDK event emitter and controlled timers for the wrapper tests.

| Case | Expected observation |
| --- | --- |
| Two simultaneous first requests | One client is created and neither operation runs before readiness. |
| Creation with only a title | SDK receives the default description, invitees, and owner group type. HTTP returns the nested thread ID. |
| Missing thread ID or SDK error | The wrapper rejects and the route returns an error. |
| Adding members | The SDK receives a numeric thread ID and the intended participant identifiers. |
| Sending text | The SDK receives the original text. The request completes on acknowledgement and times out if none arrives. |
| Readiness timeout | Verify the current cached rejection, then test recovery when implemented. |

For a live smoke test, use an authorized sandbox account, a disposable group, and consenting test participants. Record the returned thread ID and verify membership and message arrival independently. Neither standalone script uses the ID returned by the HTTP route.
