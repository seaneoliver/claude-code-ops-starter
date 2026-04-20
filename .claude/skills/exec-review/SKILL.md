---
name: exec-review
description: Build a leader review skill from meeting transcripts, or review a document in a leader's voice. Use when the user wants to simulate executive feedback, prepare for a document review, or build a reusable leader profile.
user-invocable: true
allowed-tools: Read, Write, Edit, Glob, Grep, AskUserQuestion, Agent
version: 1.0.0
date: 2026-03-30
---

# Exec Review

Build reusable leader review profiles from transcripts, then use them to pre-review documents before the real meeting.

## When to Use

Invoke when the user says:
- "exec review"
- "build a leader review"
- "review this like [leader name] would"
- "simulate [leader]'s feedback"
- "prepare for [leader]'s review"
- "add to [leader]" / "enrich [leader]"
- `/exec-review`

## Auto-detect Mode

On invocation, check the project root for existing leader profile files:

```
Glob: {{PROJECT_ROOT}}/*-profile.md
```

- **No profile files exist** -> Build mode.
- **Profile files exist + user says "add to [leader]" or "enrich [leader]"** -> Enrich mode.
- **Profile files exist + user provided a document** -> Review mode (if only one profile, use it; if multiple, ask which one).
- **Profile files exist, no document** -> Ask which leader to review with and ask for the document.

---

## Mode 1: Build a New Leader Profile

### Step 1: Gather context

Ask the user:

> What is the leader's name and role? Do you have meeting transcripts, document comments, or review notes? Or are YOU the leader?

### Step 2a: If the user has transcripts/notes

Ask them to paste transcripts, comments, or review notes. Multiple rounds are OK -- say "paste more, or say 'done' when finished."

Analyze all input to extract these sections (matching the template structure):

| Template Section | What to find |
|-----------------|-------------|
| Who is [Leader]? | Role, scope, reporting chain, key partners |
| Core Review Philosophy | 3-5 named principles with 3 sample phrases each |
| Feedback Patterns | 5-10 recurring questions (categorized) + 5 comment types with examples |
| Decision-Making Framework | Green flags (what earns approval) + Red flags (what triggers pushback) |
| Communication Style | Tone description + 6 sample phrases in their actual voice |
| Review Checklist | Checks grouped by Structure, Execution, Goals & Metrics, Risk |
| Example Review Comments | 3-4 full example comments by document type (strategy doc, pre-read, goals, planning proposal) |

Present the analysis and ask:

> Does this capture [leader] accurately? What would you change?

Iterate until the user confirms.

### Step 2b: If the user IS the leader

Use AskUserQuestion to ask each of these, one at a time:

1. What are the first 3 things you look for when reviewing a document?
2. What makes you push back? Any pet peeves?
3. What earns your immediate support or approval?
4. What questions do you ask in every review?
5. How would you describe your communication style?
6. What are your top 3 priorities right now?

### Step 3: Generate the profile file

Read the template at `~/.claude/skills/exec-review/leader-review.md`. Fill in every section with extracted patterns. Save as:

```
{{PROJECT_ROOT}}/[Leader-name]-profile.md
```

Use the leader's name with a capital first letter (e.g., `Alex-profile.md`).

Confirm to the user: "Built [leader name]'s review profile. Run `/exec-review` with a document to use it."

---

## Mode 1b: Enrich an Existing Profile

Triggered when a profile already exists and the user provides new source material (transcripts, meeting notes, email threads) or says "add to [leader]" / "enrich [leader]."

### Step 1: Load the existing profile

Read the leader's `-profile.md` file from the project root (`{{PROJECT_ROOT}}`).

### Step 2: Collect new material

Ask the user to paste new transcripts, comments, or notes. Multiple rounds OK -- "paste more, or say 'done' when finished."

### Step 3: Extract and diff

Analyze the new material against the existing profile. For each template section, identify:

- **New patterns** not yet captured (new principles, questions, phrases, comment types)
- **Reinforced patterns** that confirm existing entries (note the new evidence but don't duplicate)
- **Contradictions** where new behavior conflicts with what's documented (flag for user decision)

Present a summary:

> **New patterns found:** [list]
> **Reinforced:** [list]
> **Contradictions:** [list, if any]
>
> Should I merge these into [leader]'s profile?

### Step 4: Merge

On confirmation, edit the existing profile file in place:

- Append new principles, questions, or comment types to their respective sections
- Add new sample phrases to the Communication Style section
- Add new example review comments if the new material reveals a new document type
- If a contradiction was flagged and the user chose the new pattern, replace the old entry
- Update the HTML comment date: `<!-- ... | Updated: [today's date] -->`

Do not rewrite sections that weren't affected by the new material.

Confirm: "Updated [leader]'s profile with [N] new patterns."

---

## Mode 2: Review a Document

### Step 1: Load the leader profile

Read the leader's `-profile.md` file from the project root (`{{PROJECT_ROOT}}`).

### Step 2: Read the document

Read the full document before producing any feedback.

### Step 3: Produce the review

Output four sections:

#### 1. Overall Assessment
2-3 sentence high-level take in the leader's voice. Use their characteristic phrases and tone. This is what they would say in the first 30 seconds of the meeting.

#### 2. Inline Comments
Walk through the document section by section. For each significant point:
- Quote or reference the specific text
- Write the comment as the leader would say it, using their phrases and tone
- Tag each comment: `[QUESTION]`, `[PUSHBACK]`, `[APPROVE]`, or `[SUGGESTION]`

Aim for 8-15 inline comments. Prioritize the types of issues this specific leader cares about.

#### 3. Summary Table

| # | Question / Issue | Type | Suggested Owner |
|---|-----------------|------|----------------|
| 1 | ... | QUESTION | ... |
| 2 | ... | PUSHBACK | ... |

#### 4. Recommendation
3-5 bullet list of what to fix or prepare before the actual review. Prioritize by what this leader would block on vs. what they would note but let pass.

---

## Output Format

Wrap the full review output in a raw code block for paste-ready use.
