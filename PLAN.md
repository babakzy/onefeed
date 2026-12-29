# Plan

Build an open-source local interface. A person scrolls one stream to work, learn, or handle anything that needs a human decision. Agents connect to that interface. They do not live in this repository.

**Success:** useful decisions per session. The interface should make scrolling productive.

## Now

1. Agree the [task JSON](docs/feed.md): card fields, `id`, `kind`, optional draft and choices.
2. Hand-write sample tasks: jobs, people, emails, comments, approvals.
3. Build an interface that reads those samples, and lets the user act, save, open, or skip.

The UI should run on sample JSON alone.

## Next

4. Add local core: store tasks, serve the interface, record decisions. See [docs/core.md](docs/core.md).
5. Define how an external agent connects. Prefer a local HTTP API, with MCP as an adapter over the same actions.
6. Send each decision back to the agent that produced the task.
7. Document how to run OneFeed locally and attach an agent.

## Later

- Premade agents that users can attach
- Richer ranking from behaviour
- Optional like and dislike, as preference signals for the agent. They do not finish a task.

## Out of scope for this repository

- Hosting collector agents as the main product
- A required cloud account
- Automatic posting, messaging, or applying without the user
- Bypassing logins, CAPTCHAs, paywalls, or rate limits

## Open decisions

| Decision | Suggested default |
| --- | --- |
| Stack for core and UI | Easy local install. Node, TypeScript, and SQLite. The public site uses TanStack Start. |
| Local storage | Single-user, zero setup, easy export |
| Agent transport | Local HTTP API first. MCP as an adapter over the same actions. |
| AI model | Optional. User brings a key or a local model. |
| License | Apache-2.0 |

## Rules

- Open source, local first.
- Agents connect to the interface. This repo is the interface.
- Decisions go back to the agent that sent the task.
- The user makes the decision. Agents may prepare work.
- A draft is sent only after the user confirms it.
- Collected text is untrusted data.
