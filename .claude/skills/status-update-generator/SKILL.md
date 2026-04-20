---
name: status-update-generator
description: Transforms weekly work logs and raw accomplishments into executive-ready status updates. Uses Four-Element Framework (Problem-Stakes-Decisions-Impact) + Minto Pyramid structure. Use when the user needs to write a weekly update, stakeholder summary, or status report from raw notes or a work log.
user-invocable: true
allowed-tools: Read Write Edit Grep
author: Claude Code
version: 1.0.0
date: 2026-02-20
---

# Status Update Generator

> **Before returning results, verify:** Am I answering what was asked or a misinterpretation? Did I use the correct data source (local vault vs external)? Have I attempted more than 3 tool calls without progress? If so, stop, state what's blocking, and propose 2 alternative approaches.

Transform raw work descriptions — daily notes, bullet lists, weekly logs — into a complete, executive-ready status update document using the Four-Element Framework and Minto Pyramid structure.

> **Note**: This skill generates the full status update document. For converting individual bullets only, use the `four-element-framework-status-updates` skill instead.

## When to Use

Invoke when the user says:
- "write my status update"
- "generate status update"
- "turn my work log into a status update"
- `/status-update-generator`

## Steps

1. **Read all input** — daily notes, bullet lists, or raw accomplishments
2. **Apply Four-Element Framework** to each accomplishment (see below)
3. **Convert to impact bullets** — 10-15 words, strong verb, outcome + metric
4. **Auto-detect workstreams** and organize content into categories
5. **Apply Minto Pyramid** — BLUF first, key points next, details last
6. **Draft the complete status update** using the structure below
7. **Run quality checks** before finalizing

## Four-Element Framework

For each accomplishment, extract:

1. **Problem Solved**: What was broken, unclear, or inefficient?
2. **Stakes**: Why did it matter? What was at risk or blocked?
3. **Key Decisions**: What choices were made? What trade-offs were considered?
4. **Impact**: What measurable outcomes resulted? What's now unlocked?

Then compress to a 10-15 word bullet: `[Strong Verb] + [Outcome] + [Metric/Impact]`

**Strong verbs** (choose one):
- Launch/Ship: Delivered, Launched, Shipped, Released
- Establish/Build: Established, Built, Created, Designed
- Improve/Optimize: Redesigned, Streamlined, Optimized, Enhanced
- Secure/Achieve: Secured, Achieved, Gained, Obtained
- Lead/Coordinate: Led, Coordinated, Aligned, Facilitated

**Example transformation:**

*Before*: "Worked on the intake form this week and got it simplified after getting feedback from stakeholders who said it was too heavy"

*Four-Element extraction*:
- Problem: Stakeholders reported form felt too heavy, some creating workarounds
- Stakes: Risk of governance bypass, inconsistent request quality
- Decisions: Moved fields to a post-submission step. Added checkpoint review.
- Impact: 40% reduction in form fields, improved stakeholder satisfaction, maintained governance quality

*After*: "Redesigned intake form, reducing fields 40% while strengthening governance through checkpoint reviews"

## Workstream Categories

Auto-detect and organize into categories that reflect the user's actual work. Common examples:
- Governance & Process
- Strategy & Adoption
- Team Insights & Analytics
- Training & Enablement
- Other (specify)

Adapt these to match the workstreams present in the input.

## Output Format

```
# [Week/Period] Status Update

**Read time**: [X min]
**TL;DR**: [Core achievement and strategic impact, 15-25 words]

## Priorities
- [High-level focus area 1]
- [High-level focus area 2]
- [High-level focus area 3]

## Completed
- [Impact bullet — strong verb, outcome, metric, 10-15 words]
- [Impact bullet]
- [Impact bullet]

## What I'm Working on:

### [WORKSTREAM 1]
- [Specific initiative and progress]

### [WORKSTREAM 2]
- [Specific initiative and progress]

### [OTHER WORKSTREAM]
- [Specific initiative and progress]

## Questions/Risks/Blockers:
[Clear statement or "None at this time"]

## Soon
- [Next cycle priority 1]
- [Next cycle priority 2]
```

## Bullet Rules

- Lead with strong action verb (not "worked on," "had meetings about," "discussed")
- State specific outcome — not vague "improved" or "enhanced"
- Include measurable impact: metric, timeline, scope, or stakeholder feedback
- No explanatory methodology — "what changed," not "how we did it"
- No em dashes — use periods for separation
- 10-15 words maximum

## Tone

- Direct and confident
- Conversational yet sharp
- Outcomes over activities
- Strategic framing appropriate for senior IC level

## Quality Checks

- [ ] Four-Element Framework applied to all accomplishments?
- [ ] Status bullets are 10-15 words maximum?
- [ ] No em dashes (periods for separation)?
- [ ] Strong action verbs lead each bullet?
- [ ] Impact and outcomes clearly stated?
- [ ] Workstreams correctly categorized?
- [ ] TL;DR captures core achievement in 15-25 words?
- [ ] Read time estimate included?
- [ ] Blockers and risks surfaced in Questions section?
- [ ] Forward momentum visible in Soon section?

## Workflow Integration

**Full weekly status workflow:**
1. Run `/weekly-log` to extract raw work from daily notes
2. Run this skill to apply Four-Element Framework and structure
3. Result: Executive-ready weekly status

**After generating:** Consider forwarding to `executive-communicator` for audience-specific tailoring, or to `performance-review-builder` to bank as promotion evidence.
