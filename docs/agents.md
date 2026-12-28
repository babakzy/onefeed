# Agents

This repository is the interface. Agents live elsewhere. A user connects their own agents, or attaches a premade agent.

An agent may use any algorithm. OneFeed does not care how it searches. It cares that the agent can send [items](feed.md) and receive feedback.

## What agents bring

Anything that needs a human decision, for example:

- a job or client lead
- a person or company worth contacting
- an email waiting for a reply
- a post waiting for a comment
- a draft waiting for approval
- a lesson, paper, or question for learning

## Connect

The exact transport is still open. Planned options include MCP and a local API. Until that is chosen, the stable contract is the item JSON.

An agent must:

- send items that match [`protocol/schemas/item.schema.json`](../protocol/schemas/item.schema.json)
- give each item a stable identity so feedback can find it again
- accept like and dislike for items it sent

An agent must not require the user to open a separate UI for ordinary decisions. Those decisions belong in the interface.

## Feedback

When the user likes or dislikes a card, OneFeed records it and delivers it to the agent that produced the item.

The agent can use that signal to bring more related items next time, and fewer of the rejected kind.

Feedback stays on the user's machine unless the user connects an agent that sends data elsewhere. The UI should make that visible.

## Premade agents

OneFeed may later offer premade agents. They use the same connection path as a user's own agent. They are optional.
