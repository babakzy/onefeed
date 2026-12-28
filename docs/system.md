# System

OneFeed runs on the user's machine.

| Part | Job |
| --- | --- |
| **UI** | The interface. Renders [item JSON](feed.md). Like, dislike, open, act. |
| **Core** | Stores items, serves the UI, accepts agent connections, returns feedback. |
| **Agents** | Outside this repository. They send items and receive like/dislike. See [Agents](agents.md). |

```
You → UI → Core ← items ← your agents or premade agents
              │
              └── like / dislike → the agent that sent the item
```

The UI talks only to core. Agents talk only to core.

## Local use

A user clones or installs OneFeed, runs it locally, and connects agents. No hosted account is required.

## Privacy

- Interface data and feedback stay local by default.
- The user chooses which agents to connect.
- Nothing is posted or sent in the user's name without approval.
- The user can export or delete local data, and disconnect an agent.

An AI model is optional. If a connected agent or OneFeed uses a hosted model, the UI says what text is sent.

## Human decisions

Cards are for work a person should decide: reply, comment, approve, apply, save, skip. Agents may draft. The user stays in the loop.
