---
description: Use Opus model for complex task decomposition, then hand off to execution
---

Switch to deep planning mode for: $ARGUMENTS

## Instructions

This command uses Opus-level reasoning for tasks that need it:
- Architecture decisions with 5+ components
- Multi-week project planning
- Strategic trade-off analysis
- Novel problem decomposition (no obvious playbook)

**Step 1: Assess scope**
If $ARGUMENTS is provided, analyze it. If not, ask: "What are you trying to plan? Describe the goal and any constraints."

**Step 2: Deep decomposition**
Think through the problem from first principles. For the task:
- What are the 3-5 core sub-problems?
- What are the dependencies between them?
- What could go wrong? (top 3 failure modes)
- What's the simplest path that works?

**Step 3: Generate a task spec**
Output a concise spec that could be handed off to execution:
```
## Goal
[1 sentence]

## Approach
[3-5 numbered steps, each actionable]

## Risks
[2-3 specific risks with mitigations]

## Success criteria
[How you'll know it's done]
```

**Step 4: Transition**
Offer to move directly into execution mode with the spec as context, or save the spec to a file for later.

Note: Use this command when "think hard" or "ultrathink" is not getting the depth you need.
