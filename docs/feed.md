# Interface

The interface is a list of cards. Each card is rendered from one JSON item.

The backend writes the sentence. The frontend does not invent word order. It reads the structured `sentence`, then inserts the matching person or company inline, with image and link.

## Card layout

```
[favicon] Source · Action
structured sentence, with people and companies inline
content, if present
```

Examples the UI can draw from JSON:

```
[upwork icon] Upwork · Outreach
[Brightwave logo] Brightwave needs a product designer for a dashboard design
```

```
[linkedin icon] LinkedIn · Engage
[avatar] Daniel Reyes asked for feedback on his onboarding flow
We're shipping a new onboarding this month and I'd love notes on where people get stuck.
```

```
[linkedin icon] LinkedIn · Connect
[avatar] Daniel Reyes at [Brightwave logo] Brightwave is hiring a product designer
```

```
[linkedin icon] LinkedIn · Read
[Brightwave logo] Brightwave's [avatar] Daniel Reyes shared a hiring note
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

## Item JSON

Every item has these fields:

| Field | Type | Meaning |
| --- | --- | --- |
| `sourceUrl` | string | Link to the original |
| `sourceName` | string | Display name, such as `Upwork` |
| `sourceFaviconUrl` | string | Source icon |
| `sourceBrandColor` | string | Hex colour, such as `#14A800` |
| `action` | string | Free text shown on the card, such as `Outreach` or `Write a pitch` |
| `people` | array | People the sentence may mention. Use `[]` when none. |
| `company` | object or `null` | Company the sentence may mention. Use `null` when none. |
| `sentence` | array | Ordered parts: text, person, company |
| `content` | string or `null` | Body text, such as a post |

Optional: `id`, `publishedAt`.

`people` and `company` hold the facts: name, image, link. `sentence` decides where those facts appear in the line.

A `person` part must use an index that exists in `people`. A `company` part may appear only when `company` is not `null`. The same person or company may appear more than once.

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

## Examples

Company:

```json
{
  "id": "itm_01",
  "sourceUrl": "https://www.upwork.com/jobs/~01brightwave",
  "sourceName": "Upwork",
  "sourceFaviconUrl": "https://www.upwork.com/favicon.ico",
  "sourceBrandColor": "#14A800",
  "action": "Outreach",
  "people": [],
  "company": {
    "name": "Brightwave",
    "logoUrl": "https://example.com/logos/brightwave.png",
    "url": "https://brightwave.example"
  },
  "sentence": [
    { "type": "company" },
    { "type": "text", "value": " needs a product designer for a dashboard design" }
  ],
  "content": null,
  "publishedAt": "2026-12-24T08:10:00Z"
}
```

Person:

```json
{
  "id": "itm_02",
  "sourceUrl": "https://www.linkedin.com/posts/daniel-reyes-onboarding",
  "sourceName": "LinkedIn",
  "sourceFaviconUrl": "https://www.linkedin.com/favicon.ico",
  "sourceBrandColor": "#0A66C2",
  "action": "Engage",
  "people": [
    {
      "name": "Daniel Reyes",
      "avatarUrl": "https://example.com/avatars/daniel-reyes.png",
      "url": "https://www.linkedin.com/in/daniel-reyes"
    }
  ],
  "company": null,
  "sentence": [
    { "type": "person", "index": 0 },
    { "type": "text", "value": " asked for feedback on his onboarding flow" }
  ],
  "content": "We're shipping a new onboarding this month and I'd love notes on where people get stuck.",
  "publishedAt": "2026-12-25T14:02:00Z"
}
```

Person, then company:

```json
{
  "id": "itm_03",
  "sourceUrl": "https://www.linkedin.com/posts/daniel-reyes-hiring",
  "sourceName": "LinkedIn",
  "sourceFaviconUrl": "https://www.linkedin.com/favicon.ico",
  "sourceBrandColor": "#0A66C2",
  "action": "Connect",
  "people": [
    {
      "name": "Daniel Reyes",
      "avatarUrl": "https://example.com/avatars/daniel-reyes.png",
      "url": "https://www.linkedin.com/in/daniel-reyes"
    }
  ],
  "company": {
    "name": "Brightwave",
    "logoUrl": "https://example.com/logos/brightwave.png",
    "url": "https://brightwave.example"
  },
  "sentence": [
    { "type": "person", "index": 0 },
    { "type": "text", "value": " at " },
    { "type": "company" },
    { "type": "text", "value": " is hiring a product designer" }
  ],
  "content": null,
  "publishedAt": "2026-12-26T09:15:00Z"
}
```

Company, then person:

```json
{
  "id": "itm_04",
  "sourceUrl": "https://www.linkedin.com/posts/brightwave-hiring-note",
  "sourceName": "LinkedIn",
  "sourceFaviconUrl": "https://www.linkedin.com/favicon.ico",
  "sourceBrandColor": "#0A66C2",
  "action": "Read",
  "people": [
    {
      "name": "Daniel Reyes",
      "avatarUrl": "https://example.com/avatars/daniel-reyes.png",
      "url": "https://www.linkedin.com/in/daniel-reyes"
    }
  ],
  "company": {
    "name": "Brightwave",
    "logoUrl": "https://example.com/logos/brightwave.png",
    "url": "https://brightwave.example"
  },
  "sentence": [
    { "type": "company" },
    { "type": "text", "value": "'s " },
    { "type": "person", "index": 0 },
    { "type": "text", "value": " shared a hiring note" }
  ],
  "content": null,
  "publishedAt": "2026-12-26T11:40:00Z"
}
```

Sample files live in [`protocol/examples/`](../protocol/examples/). The JSON Schema is [`protocol/schemas/item.schema.json`](../protocol/schemas/item.schema.json).

## Interface behaviour

- One column of cards.
- New items wait behind a "Show N new" button. Cards on screen stay put.
- Like, dislike, save, and open are always available.
- Like and dislike are feedback for the agent that sent the item.
- When nothing good is left, say so.

The UI must render a full interface from a JSON array of these items, with no core and no agents.
