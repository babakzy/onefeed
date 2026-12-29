# Interface

The interface is a list of cards. Each card is one task that needs a human.

The backend writes the sentence. The frontend does not invent word order. It reads the structured `sentence`, then inserts the matching person or company inline, with image and link.

The UI uses `kind` to know which controls to show. `action` is the label on the card.

## Card layout

```
[favicon] Action, then the structured sentence, with people and companies inline     Open
content, if present
media preview, if present
controls for this kind of task
time · agent                                                         Save · Skip
```

The action is the first word of the heading, then the sentence. Open sits at the top right. Kind controls sit under the body. Save and Skip stay in the same place on every card.

Examples the UI can draw from JSON:

```
[didon icon] Review [Didon logo] Didon needs a review of the work journal onboarding
```

```
[babakzy.com icon] Read [avatar] Babak Sadeghzadeh asked for notes on the OneFeed card format
The sample interface should read one JSON file. The cards should show a person, a company, and the sentence in that order.
```

```
[babakzy.com icon] Connect [avatar] Babak Sadeghzadeh at [Didon logo] Didon shared a build update for the time tracker
```

```
[linkvoices icon] Reply [LinkVoices logo] LinkVoices's [avatar] Babak Sadeghzadeh asked whether the invoice copy is ready
```

The last example is the same facts in a different order. The backend chooses the order. The UI only renders the parts.

## How the UI renders `sentence`

`sentence` is an array of parts, in display order.

| Part | UI does |
| --- | --- |
| `{ "type": "text", "value": "..." }` | Show the text |
| `{ "type": "person", "index": 0 }` | Look up `people[0]`. Show avatar if present, then the name. If the person has a `url`, the name is a link. |
| `{ "type": "company" }` | Look up `company`. Show logo if present, then the name. If the company has a `url`, the name is a link. |

Walk the array from left to right. Do not prepend or reorder people and companies.

Other rules:

- `sourceBrandColor` tints the source chip.
- `action` is free text and is shown as written.
- Show `content` under the sentence when it is present.
- If an avatar or logo is missing or does not load, show the initials of the name instead.
- If a `person` part points to an index that is not in `people`, skip that part. Do not fail the card.
- The card opens `sourceUrl`, except when the user clicks a person or company link.

## Task JSON

Every task has the card fields below. Agents that connect to core must also send `id` and `kind`.

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | string | Stable identity. Required when an agent sends the task to core. |
| `kind` | string | What the human is asked to do. See kinds below. |
| `sourceUrl` | string | Link to the original |
| `sourceName` | string | Display name, such as `Upwork` |
| `sourceFaviconUrl` | string | Source icon |
| `sourceBrandColor` | string | Hex colour, such as `#14A800` |
| `action` | string | Free text shown on the card, such as `Outreach` or `Write a pitch` |
| `people` | array | People the sentence may mention. Use `[]` when none. |
| `company` | object or `null` | Company the sentence may mention. Use `null` when none. |
| `sentence` | array | Ordered parts: text, person, company |
| `content` | string or `null` | Body text, such as a post |
| `draft` | string or `null` | Optional text the agent prepared. The user can edit it. |
| `choices` | array or `null` | Optional options for `kind: "choose"`. |

Optional: `publishedAt`.

`people` and `company` hold the facts: name, image, link. `sentence` decides where those facts appear in the line.

A `person` part must use an index that exists in `people`. A `company` part may appear only when `company` is not `null`. The same person or company may appear more than once.

Sample JSON used only to draw cards may omit `kind`. The UI then treats the card as `open`.

### Kinds

| `kind` | Human does | UI shows |
| --- | --- | --- |
| `open` | Handle it at the source | Read or watch layout. A media preview when the item has image or video. |
| `reply` | Write or edit a reply | Editable text box prefilled with `draft`, and Send |
| `approve` | Accept or reject a draft | Draft preview, Approve, and Reject |
| `choose` | Pick one prepared option | Choice buttons from `choices` (`id`, `label`) |
| `confirm` | Mark the work done | Confirm |

Every card also shows Open at the top right, and Save and Skip in the same place at the bottom.

`action` stays free text for display. `kind` is the closed set the UI knows how to act on.

### `people[]`

| Field | Type |
| --- | --- |
| `name` | string |
| `avatarUrl` | string or `null` |
| `url` | string or `null` |

### `company`

| Field | Type |
| --- | --- |
| `name` | string |
| `logoUrl` | string or `null` |
| `url` | string or `null` |

### `sentence[]`

| Field | Type | Used by |
| --- | --- | --- |
| `type` | `text`, `person`, or `company` | Every part |
| `value` | string | `text` |
| `index` | number | `person` |

### `choices[]`

| Field | Type |
| --- | --- |
| `id` | string |
| `label` | string |

## Examples

Company:

```json
{
  "id": "itm_01",
  "kind": "approve",
  "sourceUrl": "https://didon.app",
  "sourceName": "Didon",
  "sourceFaviconUrl": "https://didon.app/favicon.ico",
  "sourceBrandColor": "#87C198",
  "action": "Review",
  "people": [],
  "company": {
    "name": "Didon",
    "logoUrl": "https://didon.app/apple-touch-icon.png",
    "url": "https://didon.app"
  },
  "sentence": [
    { "type": "company" },
    { "type": "text", "value": " needs a review of the work journal onboarding" }
  ],
  "content": null,
  "draft": null,
  "choices": null,
  "publishedAt": "2026-12-24T08:10:00Z"
}
```

Person:

```json
{
  "id": "itm_02",
  "kind": "open",
  "sourceUrl": "https://babakzy.com",
  "sourceName": "babakzy.com",
  "sourceFaviconUrl": "https://babakzy.com/favicon.ico",
  "sourceBrandColor": "#111111",
  "action": "Read",
  "people": [
    {
      "name": "Babak Sadeghzadeh",
      "avatarUrl": "https://avatars.githubusercontent.com/u/20987819?v=4",
      "url": "https://babakzy.com"
    }
  ],
  "company": null,
  "sentence": [
    { "type": "person", "index": 0 },
    { "type": "text", "value": " asked for notes on the OneFeed card format" }
  ],
  "content": "The sample interface should read one JSON file. The cards should show a person, a company, and the sentence in that order.",
  "draft": null,
  "choices": null,
  "publishedAt": "2026-12-25T14:02:00Z"
}
```

Person, then company:

```json
{
  "id": "itm_03",
  "kind": "open",
  "sourceUrl": "https://babakzy.com",
  "sourceName": "babakzy.com",
  "sourceFaviconUrl": "https://babakzy.com/favicon.ico",
  "sourceBrandColor": "#111111",
  "action": "Connect",
  "people": [
    {
      "name": "Babak Sadeghzadeh",
      "avatarUrl": "https://avatars.githubusercontent.com/u/20987819?v=4",
      "url": "https://babakzy.com"
    }
  ],
  "company": {
    "name": "Didon",
    "logoUrl": "https://didon.app/apple-touch-icon.png",
    "url": "https://didon.app"
  },
  "sentence": [
    { "type": "person", "index": 0 },
    { "type": "text", "value": " at " },
    { "type": "company" },
    { "type": "text", "value": " shared a build update for the time tracker" }
  ],
  "content": null,
  "draft": null,
  "choices": null,
  "publishedAt": "2026-12-26T09:15:00Z"
}
```

Company, then person:

```json
{
  "id": "itm_04",
  "kind": "reply",
  "sourceUrl": "https://linkvoices.com",
  "sourceName": "LinkVoices",
  "sourceFaviconUrl": "https://linkvoices.com/favicon.ico",
  "sourceBrandColor": "#111111",
  "action": "Reply",
  "people": [
    {
      "name": "Babak Sadeghzadeh",
      "avatarUrl": "https://avatars.githubusercontent.com/u/20987819?v=4",
      "url": "https://babakzy.com"
    }
  ],
  "company": {
    "name": "LinkVoices",
    "logoUrl": "https://linkvoices.com/favicon.ico",
    "url": "https://linkvoices.com"
  },
  "sentence": [
    { "type": "company" },
    { "type": "text", "value": "'s " },
    { "type": "person", "index": 0 },
    { "type": "text", "value": " asked whether the invoice copy is ready" }
  ],
  "content": null,
  "draft": "The invoice copy is ready. I attached it here.",
  "choices": null,
  "publishedAt": "2026-12-26T11:40:00Z"
}
```

Current sample files in [`protocol/examples/`](../protocol/examples/) still show the card fields. The JSON Schema is [`protocol/schemas/item.schema.json`](../protocol/schemas/item.schema.json). Core will require `id` and `kind` when agents connect. Until the schema is updated, extra fields such as `kind` and `draft` may be stored with the card.

## Decision JSON

When the user acts, the UI sends a decision to core. Core records it and delivers it to the agent that sent the task.

```json
{
  "itemId": "itm_04",
  "kind": "reply",
  "result": { "text": "The invoice copy is ready. I attached it here." },
  "at": "2026-12-29T07:20:00Z"
}
```

| Field | Meaning |
| --- | --- |
| `itemId` | The task `id` |
| `kind` | The task kind |
| `result` | What the user did. Shape depends on `kind`. |
| `at` | When the user decided |

| `kind` | `result` |
| --- | --- |
| `open` | `{ "opened": true }` |
| `reply` | `{ "text": "..." }` |
| `approve` | `{ "approved": true }` or `{ "approved": false }` |
| `choose` | `{ "choiceId": "..." }` |
| `confirm` | `{ "done": true }` |

Skip is also a decision: `{ "skipped": true }`. Save is local. It does not go to the agent unless a later version says so.

## Interface behaviour

- One column of cards. Each card is a task that still needs a human.
- New tasks wait behind a "Show N new" button. Cards on screen stay put.
- Open stays at the top right of every card. Save and Skip stay in the same place at the bottom. The controls for that `kind` sit above Save and Skip.
- `open` cards use a read or watch layout. When the item includes media, the UI shows a preview card with the image or video still, not a labelled placeholder.
- `reply` cards prefill the box with `draft` when it is present. Send records the reply.
- `approve` cards show the `draft` as a preview. Approve and Reject both finish the card.
- `choose` cards show one button per `choices` entry.
- `confirm` cards show a primary Confirm button.
- A decision goes back to the agent that sent the task.
- A draft stays on the card until the user confirms it.
- When nothing is left to act on, say so.

The UI must render a full interface from a JSON array of card items, with no core and no agents.
