# Getting started

OneFeed is still in planning. There is no installable app yet. The task format, sample JSON, and these docs are in the repository.

## Read first

1. [Interface](feed.md): how a card is drawn, and how a task is decided
2. [Agents](agents.md): what an outside agent must send and receive
3. [System](system.md): UI, core, and privacy
4. [Core](core.md): local storage, task states, and the API
5. [Plan](../PLAN.md): what to build first

## Try the format

Sample items live in [`protocol/examples/`](../protocol/examples/). The schema is [`protocol/schemas/item.schema.json`](../protocol/schemas/item.schema.json).

An interface can render those files with no core and no agents. Sample cards may omit `kind`. The UI then treats them as `open`.

## Run this website

The landing page and docs site live in [`site/`](../site/). They use TanStack Start.

```bash
cd site
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The sample interface is at [http://localhost:3000/demo](http://localhost:3000/demo).

## Connect an agent

Until core ships, the stable contract is the task JSON. An agent must send tasks that match the card rules, give each task a stable identity and a `kind`, and accept decisions for tasks it sent.

See [Agents](agents.md).
