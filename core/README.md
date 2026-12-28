# Core

The local service that stores items, serves the interface, accepts agent connections, and returns like and dislike feedback.

**Status:** not started.

Core validates items against [`protocol/schemas/item.schema.json`](../protocol/schemas/item.schema.json). Agents connect from outside this repository. See [docs/system.md](../docs/system.md) and [docs/agents.md](../docs/agents.md).
