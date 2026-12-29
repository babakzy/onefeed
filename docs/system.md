# System

OneFeed runs on the user's machine.

| Part | Job |
| --- | --- |
| **UI** | The interface. Renders [task JSON](feed.md). Save, open, skip, and act. |
| **Core** | Stores tasks, serves the UI, accepts agent connections, returns decisions. See [Core](core.md). |
| **Agents** | Outside this repository. They send tasks and receive decisions. See [Agents](agents.md). |

```
You → UI → Core ← tasks ← your agents or premade agents
              │
              └── decision → the agent that sent the task
```

The UI talks only to core. Agents talk only to core.

Each card is a task that needs a human. The card is the display. The decision is the work.

## Local use

A user clones or installs OneFeed, runs it locally, and connects agents. No hosted account is required.

## Privacy

- Interface data and decisions stay local by default.
- The user chooses which agents to connect.
- Nothing is posted or sent in the user's name without approval.
- A draft stays in the interface until the user confirms it.
- The user can export or delete local data, and disconnect an agent.

An AI model is optional. If a connected agent or OneFeed uses a hosted model, the UI says what text is sent.

## Human decisions

Cards are for work a person should decide: reply, comment, approve, apply, save, skip. Agents may draft. The user stays in the loop.

Like and dislike are not part of the first interface. They may come later as optional preference signals. See [PLAN.md](../PLAN.md).
