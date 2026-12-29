# Core

Core is the local service. It stores tasks, serves the interface, accepts agent connections, and returns decisions to the agent that sent each task.

**Status:** not started.

The UI talks only to core. Agents talk only to core.

## Job

| Core does | Core leaves to agents |
| --- | --- |
| Validate and store tasks | Search, collect, and rank |
| Serve the open stream | Choose the source and the algorithm |
| Record decisions, save, open, and skip | Carry out work after the user approves |
| Deliver each decision to the producing agent | Learn from later optional signals |
| Export, delete, disconnect | |

Core merges tasks into one stream. A simple order is enough: keep each agent's order, and do not let one agent fill the whole interface. Ranking across agents can wait.

## Suggested defaults

These match the open decisions in [PLAN.md](../PLAN.md). They are the intended first build, not code yet.

| Piece | Default |
| --- | --- |
| Runtime | Node and TypeScript, one local process |
| Storage | SQLite under `data/` |
| UI and agent contract | Local HTTP API on `127.0.0.1` |
| MCP | Adapter over the same functions as the HTTP API |
| Install | Easy local start. No hosted account. |

## Identity

- An agent must send a stable `id` on every task.
- Core uniqueness is `(agentId, id)`. Two agents may reuse the same local id.
- Core stores `agentId` at connection time. The card JSON stays display data.
- Core rejects a task with no `id`.

## Task states

| State | Meaning |
| --- | --- |
| `pending` | Arrived while the user was scrolling |
| `needs_action` | Visible, waiting for the human |
| `waiting` | User approved; the agent still has to carry it out |
| `done` | Finished |
| `skipped` | User dismissed it |

The stream shows `needs_action`. "Show N new" moves `pending` into `needs_action`. Done and skipped leave the stream. Saved is a flag on the same task.

## HTTP API

Bind only to localhost. Give the UI and each agent a local token. Check `Origin` so another website cannot call the local API.

### UI

| Method | Purpose |
| --- | --- |
| `GET /api/interface` | Tasks in `needs_action` |
| `GET /api/interface/pending` | Count for "Show N new" |
| `POST /api/interface/reveal` | Move pending tasks into the stream |
| `POST /api/items/:id/decide` | Record a decision and queue delivery |
| `POST /api/items/:id/save` | Toggle saved |
| `POST /api/items/:id/skip` | Skip the task |
| `POST /api/items/:id/open` | Record that the user opened `sourceUrl` |
| `GET /api/saved` | Saved list |
| `GET /api/agents` | Connected agents and whether they send data off the machine |
| `DELETE /api/agents/:id` | Disconnect |
| `GET /api/export` | JSON dump of tasks, events, and decisions |
| `DELETE /api/data` | Wipe local data |

### Agents

| Method | Purpose |
| --- | --- |
| `POST /api/agents/register` | Name, callback URL or poll mode, privacy flag |
| `POST /api/agents/:id/items` | One task or a batch |
| `GET /api/agents/:id/decisions` | Pull decisions since a cursor |
| `POST /api/agents/:id/disconnect` | Agent-side disconnect |

MCP tools can be the same actions: register, publish tasks, poll decisions, disconnect.

The local HTTP API is the real contract. MCP calls the same functions.

## Delivery

Core records a decision first, then delivers it. If the agent is offline, keep the row queued and retry. The user can inspect undelivered decisions.

A draft leaves the machine only after the user confirms it. Collected `content` is display text. Core never executes it.

## Later

Like and dislike are optional. They are not part of the first core. If they are added later, they are preference signals for the agent. They do not finish the task. See [PLAN.md](../PLAN.md).
