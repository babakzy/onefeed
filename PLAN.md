# Plan

Build an open-source local interface. A person scrolls one stream to work, learn, or handle anything that needs a human decision. Agents connect to that interface. They do not live in this repository.

**Success:** useful decisions per session. The interface should make scrolling productive.

## Now

1. Agree the [item JSON](docs/feed.md).
2. Hand-write sample items: jobs, people, emails, comments, approvals.
3. Build an interface that reads those samples, with like and dislike.

The UI should run on sample JSON alone.

## Next

4. Add local core: store items, serve the interface, record like and dislike.
5. Define how an external agent connects, for example MCP or an API.
6. Send like and dislike back to the agent that produced the item.
7. Document how to run OneFeed locally and attach an agent.

## Later

- Premade agents that users can attach
- Acting from a card: reply, comment, approve
- Richer ranking from behaviour

## Out of scope for this repository

- Hosting collector agents as the main product
- A required cloud account
- Automatic posting, messaging, or applying without the user
- Bypassing logins, CAPTCHAs, paywalls, or rate limits

## Open decisions

| Decision | Suggested default |
| --- | --- |
| Stack for core and UI | Easy local install. The public site uses TanStack Start. |
| Local storage | Single-user, zero setup, easy export |
| Agent transport | MCP, local API, or both |
| AI model | Optional. User brings a key or a local model. |
| License | Apache-2.0 |

## Rules

- Open source, local first.
- Agents connect to the interface. This repo is the interface.
- Like and dislike go back to the agent that sent the item.
- The user makes the decision. Agents may prepare work.
- Collected text is untrusted data.
