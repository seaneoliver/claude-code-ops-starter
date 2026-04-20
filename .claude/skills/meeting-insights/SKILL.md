---
name: meeting-insights
description: Transform meeting notes into 3 takeaways, 2 actions, 1-2 roadblocks, a read of the room, and 2 follow-up messages (Teams + Email). Use when the user shares meeting notes or says "meeting insights", "process this meeting", or "give me takeaways".
user-invocable: true
allowed-tools: Read Grep
author: Claude Code
version: 1.0.0
date: 2026-02-20
---

# Meeting Insights

> **Before returning results, verify:** Am I answering what was asked or a misinterpretation? Did I use the correct data source (local vault vs external)? Have I attempted more than 3 tool calls without progress? If so, stop, state what's blocking, and propose 2 alternative approaches.

Transform raw meeting notes into structured insights and ready-to-send follow-up messages.

## When to Use

Invoke when the user says:
- "process this meeting"
- "meeting insights"
- "synthesize these notes"
- "give me takeaways from this meeting"

## Steps

1. **Read all notes** fully before writing anything
2. **Extract 3 strategic takeaways** — subtle connections, overlooked implications, relationship/alignment dynamics
3. **Extract 2 concrete actions** — use the four-element structure (What/Why/Timeline/How it moves the group forward)
4. **Identify 1-2 roadblocks** — risks, concerns, or dependencies to flag proactively
5. **Write a Read of the Room** — mood/energy, tensions, alignment signals, tone recommendation for follow-up
6. **Draft Teams message** using the structured format below
7. **Draft Email message** as the fuller version

## Output Format

### 1. My Takeaways (3)

Three insights focused on:
- Subtle connections between topics
- Overlooked implications
- Relationship or alignment dynamics

### 2. Actions (2)

Each action must have all four elements:
1. **What I'll do**: Concrete and specific (not "review decks" — "review all decks through the lens of X")
2. **Why it matters**: Clear purpose explaining the business value
3. **Timeline**: Specific date or timeframe (not "soon")
4. **How it moves the group forward**: Specific impact described

### 3. Roadblocks (1-2)

Potential risks, concerns, or dependencies to flag proactively.

### 4. Read of the Room

Four elements required:
1. **Mood/Energy**: Overall energy level and engagement
2. **Tensions**: Any conflicts or concerns surfaced
3. **Alignment Signals**: Where agreement/disagreement showed up
4. **Tone Recommendation**: How these signals should influence follow-up tone

### 5. Follow-Up Messages

**Teams Message** (shorter, casual):
```
[Brief, outcome-focused thanks — e.g., "Thanks for the candid discussion today."]

Key takeaway: [One concise statement, 1-2 sentences]

Next steps:
- **I'll [action description]** (your name)
- **[Action description]** (Owner)

Let me know if you see gaps or want to adjust the approach.
```

**Email Message** (fuller):
- Opening: Brief thanks
- Main takeaway: Core insight that reframes the problem or situation
- Next steps: What/goal/how for each action, with specific timeline
- Invitation: Open for feedback

## Constraints

**Never use:**
- Em dashes (use periods)
- Exclamation marks
- Corporate filler or buzzwords
- Vague commitments ("I'll try to...")
- More than one "it/this/that" per sentence

**Always:**
- Short sentences (subject and verb within 12 words)
- Active voice
- Concrete nouns over abstractions
- Both messages distinct — Teams is shorter and casual, Email is fuller
- Messages reflect the Read of the Room tone recommendation
