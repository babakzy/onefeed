# Core

The local service that stores tasks, serves the interface, accepts agent connections, and returns decisions to the agent that sent each task.

**Status:** not started.

See [docs/core.md](../docs/core.md), [docs/system.md](../docs/system.md), and [docs/agents.md](../docs/agents.md).

Core validates card fields against [`protocol/schemas/item.schema.json`](../protocol/schemas/item.schema.json). Agents that connect must also send a stable `id` and a `kind`. Agents connect from outside this repository.
