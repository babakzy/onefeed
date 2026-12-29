# Protocol

Shared JSON between OneFeed and the agents that connect to it.

Agents live outside this repository. They send tasks in this format and receive decisions.

## Task

The UI renders cards from this object. Core stores it as a task. See [docs/feed.md](../docs/feed.md).

- Schema: [`schemas/item.schema.json`](schemas/item.schema.json)
- Examples: [`examples/`](examples/)
- Sample interface: [`examples/feed.json`](examples/feed.json)

The current schema and sample files describe the card fields. Agents that connect to core must also send a stable `id` and a `kind`. Optional fields: `draft`, `choices`. See [docs/feed.md](../docs/feed.md).

The connection transport is a local HTTP API, with MCP as an adapter. See [docs/core.md](../docs/core.md) and [docs/agents.md](../docs/agents.md).

## Decision

When the user acts, core records a decision and delivers it to the agent that sent the task.

```json
{
  "itemId": "itm_04",
  "kind": "reply",
  "result": { "text": "The invoice copy is ready. I attached it here." },
  "at": "2026-12-29T07:20:00Z"
}
```

Sample data is invented. Do not use real people or copied listings.

## Validate items

The validator checks an item or an array of items against the item schema and the cross-field rules in [docs/feed.md](../docs/feed.md):

- a `person` part must point to an index that exists in `people`
- a `company` part is only allowed when `company` is not `null`

Run it from the repository root on a file or directory:

```bash
node protocol/validate.mjs protocol/examples
```

Or use the npm script:

```bash
npm run validate:protocol
```

Each error prints the item `id` and the field path, for example:

```text
itm_bad_index: sentence[0].index: person index 1 is out of range; people has 1 entry
```

Run the validator tests:

```bash
node --test protocol/validate.test.mjs
# or
npm run test:protocol
```
