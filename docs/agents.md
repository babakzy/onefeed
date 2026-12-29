# Agents

This repository is the interface. Agents live elsewhere. A user connects their own agents, or attaches a premade agent.

An agent may use any algorithm. OneFeed does not care how it searches. It cares that the agent can send [tasks](feed.md) and receive decisions.

## What agents bring

Anything that needs a human decision, for example:

- a job or client lead
- a person or company worth contacting
- an email waiting for a reply
- a post waiting for a comment
- a draft waiting for approval
- a lesson, paper, or question for learning

## Connect

The local HTTP API is the planned contract. MCP can wrap the same actions. Until the first core ships, the stable shape is the task JSON in [Interface](feed.md).

An agent must:

- send tasks that match the card rules in [Interface](feed.md)
- give each task a stable `id` so a decision can find it again
- set `kind` so the interface knows which controls to show
- accept decisions for tasks it sent

An agent must not require the user to open a separate UI for ordinary decisions. Those decisions belong in the interface.

Core stores `agentId` when the agent connects. Uniqueness is `(agentId, id)`.

## Decisions

When the user acts on a card, OneFeed records the decision and delivers it to the agent that produced the task.

The agent can use that result to continue the work: send the approved reply, mark the review done, or bring the next task.

A draft is untrusted text. OneFeed shows it. The user edits or confirms it. Only then does the decision go back to the agent.

Decisions stay on the user's machine unless the user connects an agent that sends data elsewhere. The UI should make that visible.

## Later: like and dislike

Like and dislike are optional and later. If they are added, they tell the agent what to bring next. They do not finish the task. See [PLAN.md](../PLAN.md).

## Premade agents

OneFeed may later offer premade agents. They use the same connection path as a user's own agent. They are optional.
