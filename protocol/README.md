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
