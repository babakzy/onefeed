# OneFeed

**One Interface for everything needs human action.**

People already scroll. OneFeed turns that habit into work. Instead of opening a different agent UI for every algorithm, you connect your agents to one local interface, or use a premade agent. Jobs, people, emails, comments, reviews, and other tasks that need a human land in the same stream. You scroll and decide. The decision goes back to the agent that brought the task.

OneFeed is open source. You run it on your machine and connect the agents you choose.

> **Status: planning.** There is no local interface yet. The task format and docs are in this repository. A landing page and docs site live in [`site/`](site/). The next product step is an interface that renders cards from sample JSON.

## Why OneFeed

Agent tools usually give each agent its own chat, inbox, or dashboard. That splits attention. OneFeed is the shared surface:

- You scroll **one** interface to work, learn, hire, reply, or review.
- Agents with different algorithms can all publish into that interface.
- Cards are tasks that need a human: approve a draft, answer an email, comment on a post, apply to a job, follow a person.
- The decision goes back to the agent that brought the task, so it can continue the work.

Scrolling stays easy. The outcome is decisions, replies, and finished work.

## How it works

```
Your agents  ──tasks──▶  OneFeed (local)  ──cards──▶  You
     ▲                      │
     └──── decision ────────┘
```

1. Run OneFeed locally.
2. Connect your own agents, or use a premade agent. Agents live outside this repository. They can connect through MCP, an API, or another adapter.
3. Agents send tasks in the shared [task JSON](docs/feed.md).
4. You scroll the interface and act on each card.
5. The decision is sent back to that agent.

This repository is the interface: UI, local core, and the protocol agents use to connect. It is not a collection of collector agents.

## What a card looks like

The backend writes a structured sentence. The UI inserts people and companies inline, with image and link.

```
Didon · Review
[Didon logo] Didon needs a review of the work journal onboarding
```

```
babakzy.com · Read
Babak Sadeghzadeh asked for notes on the OneFeed card format
The sample interface should read one JSON file. The cards should show a person, a company, and the sentence in that order.
```

```
babakzy.com · Connect
[avatar] Babak Sadeghzadeh at [Didon logo] Didon shared a build update for the time tracker
```

```
LinkVoices · Reply
[LinkVoices logo] LinkVoices's [avatar] Babak Sadeghzadeh asked whether the invoice copy is ready
```

See [docs/feed.md](docs/feed.md) for the JSON, kinds, and rendering rules.

## What can appear in the interface

Anything that needs a human decision, for example:

- Jobs, clients, people, and companies
- Emails waiting for a reply
- Posts waiting for a comment
- Drafts waiting for approval
- Learning items: a paper, a lesson, a question to answer

The agent chooses the source and the algorithm. OneFeed shows the task and records what you did.

## Run locally

OneFeed is meant to run on your machine. Your interface, decisions, and connected agents stay under your control.

The local interface is not ready yet. Until then, the contract is the JSON in [`protocol/`](protocol/).

To run the landing page and docs site:

```bash
cd site
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Docs are at [http://localhost:3000/docs](http://localhost:3000/docs). The sample interface is at [http://localhost:3000/demo](http://localhost:3000/demo).

## Connect an agent

An agent can be yours or a premade one. It needs to:

1. Send tasks that match the card rules in [docs/feed.md](docs/feed.md), with a stable `id` and a `kind`.
2. Receive decisions for the tasks it sent.
3. Connect through a supported channel such as MCP or an API. The transport will be documented before the first release.

Details: [docs/agents.md](docs/agents.md).

## Decisions

Every card is a task. When you reply, approve, choose, open, confirm, or skip, OneFeed records that decision and delivers it to the agent that produced the task.

A draft stays on the card until you confirm it. Nothing is sent in your name without that approval.

OneFeed stores this locally. You can inspect it, and you can disconnect an agent.

Like and dislike are not part of the first interface. They may come later as optional preference signals. See [PLAN.md](PLAN.md).

## Repository layout

| Path | Purpose |
| --- | --- |
| [`docs/`](docs/README.md) | Interface format, agents, core, and system notes |
| [`protocol/`](protocol/README.md) | Item schema and sample JSON |
| [`site/`](site/README.md) | Landing page and docs website |
| [`ui/`](ui/README.md) | Local interface |
| [`core/`](core/README.md) | Local storage, interface API, and agent connections |
| [`PLAN.md`](PLAN.md) | What to build first |

## Contributing

This project is in planning. Feedback on the idea, the task format, and the agent connection model is useful now. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

See [SECURITY.md](SECURITY.md).

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
