# Protocol

Shared JSON between OneFeed and the agents that connect to it.

Agents live outside this repository. They send items in this format and receive like and dislike feedback.

## Interface item

The UI renders cards from this object. See [docs/feed.md](../docs/feed.md).

- Schema: [`schemas/item.schema.json`](schemas/item.schema.json)
- Examples: [`examples/`](examples/)
- Sample interface: [`examples/feed.json`](examples/feed.json)

The connection transport, such as MCP or an API, will be documented with the first working core. See [docs/agents.md](../docs/agents.md).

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
