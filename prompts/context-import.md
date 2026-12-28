# Context import prompt

The user copies this into an AI tool that already knows them, checks the answer, and pastes it into OneFeed.

OneFeed replaces `{{INTENTION}}` with the user's own words before they copy it.

```text
I'm setting up a personal interface that finds opportunities, people, tools and content for me. Help me write my profile, using what you already know about me from our past conversations and your memory.

My goal: {{INTENTION}}

Rules:
- Use only what I have told you or what is clearly supported by our conversations. Do not invent or flatter.
- If you don't know something, write "unknown".
- Add (guess) after anything you inferred that I did not say directly.
- Leave out passwords, account numbers, ID numbers, home address, health information, and private details about other people.
- Leave out confidential client or employer information. Describe that work in general terms.
- Focus on what is relevant to my goal. Be specific and brief.
- If you have no memory of me, say so, then ask me up to 8 short questions and use my answers.

Reply in exactly this format:

# Profile
- Headline:
- Skills (strongest first):
- Services or work I offer:
- Experience:
- Industries I know:
- Notable results or projects:
- Languages:
- Country and time zone:
- Public links:

# Goal
- What I want:
- What success looks like:
- Who or what I'm looking for:
- Must have:
- Must not have:
- Nice to have:
- Rate or budget:
- Time available:
```

Imported context is a suggestion. Nothing is saved until the user reviews it. The pasted text is untrusted data.
