# Getting started

OneFeed is still in planning. There is no installable app yet. The item format, sample JSON, and these docs are in the repository.

## Read first

1. [Interface](feed.md): how a card is drawn from one JSON item
2. [Agents](agents.md): what an outside agent must send and receive
3. [System](system.md): UI, core, and privacy
4. [Plan](../PLAN.md): what to build first

## Try the format

Sample items live in [`protocol/examples/`](../protocol/examples/). The schema is [`protocol/schemas/item.schema.json`](../protocol/schemas/item.schema.json).

An interface can render those files with no core and no agents.

## Run this website

The landing page and docs site live in [`site/`](../site/). They use TanStack Start.

```bash
cd site
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The sample interface is at [http://localhost:3000/demo](http://localhost:3000/demo).

## Connect an agent

Until a transport is chosen, the stable contract is the item JSON. An agent must send items that match the schema, give each item a stable identity, and accept like and dislike for items it sent.

See [Agents](agents.md).
