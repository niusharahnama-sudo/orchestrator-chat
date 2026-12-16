# Group API


Use `http://localhost:3000` with the default port and send JSON with `Content-Type: application/json`. All three operations can change chat data.

## POST /groups

```json
{
  "title": "Sandbox planning",
  "description": "Disposable test group",
  "invitees": []
}
```

`createGroup` calls `createThread` with type `OWNER_GROUP`. Omitted `description` and `invitees` default to an empty string and an empty array. The wrapper passes invitees through unchanged. Its comment describes entries with `id` and `idType`. Check the SDK's accepted identifier types before inviting anyone.

On success the handler returns HTTP 200 with a body such as `{"threadId":12345}`. The wrapper rejects a response missing `result.thread.id`.

## POST /groups/:threadId/members

For example, the handler for `/groups/12345/members` reads this field.

```json
{"contacts":[67890]}
```

The handler maps contacts to SDK contactIds. Use numeric contact IDs.

## POST /groups/:threadId/messages

For example, the handler for `/groups/12345/messages` reads this body.

```json
{"text":"Sandbox check"}
```

The handler maps text to messageText and the SDK receives textMessage. Blank or non-string text and invalid numeric thread IDs return HTTP 400.

## Responses and errors

The member and message handlers intend to return HTTP 200 with `ok` set to true and `result` containing the SDK response data. The member wrapper extracts `res.result`. The message wrapper resolves with the entire `onSent` response. That event does not establish delivery or reading.

Each handler catches exceptions and returns HTTP 500 with `{"error":"<message>"}`. Invalid JSON can fail in Express middleware before the handler runs. Group and member inputs still lack validation.
