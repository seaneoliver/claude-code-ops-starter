---
name: context-file-architecture
description: |
  Structure Claude Code context files for a personal OS or knowledge vault using modular architecture. Use when: (1) AGENTS.md or CLAUDE.md exceeds 200 lines and instructions are being missed, (2) Claude forgets rules buried in the middle of long files, (3) you need to load different context for different task types without polluting unrelated sessions. Covers the routing table pattern, module file size limits, JSONL data logs, and @import syntax requirements.
author: Claude Code
version: 1.0.0
date: 2026-02-25
---

# Context File Architecture for Personal OS

## Problem

Long instruction files (200+ lines) cause "U-shaped attention" failures -- Claude reliably follows rules at the top and bottom but forgets content in the middle. A 1,163-line AGENTS.md causes rules buried at line 600 to be missed during sessions.

## Context / Trigger Conditions

- AGENTS.md or similar brain file exceeds 200 lines
- Claude consistently misses rules that exist in the file
- You want different context loaded for different task types (governance vs. communication vs. task management)
- Instructions for unrelated tasks are loading and competing for attention

## Solution

### Layer 1: Brain file (routing only, ~60-120 lines)

Keep the brain file (AGENTS.md or equivalent) as a pure routing document:
- Role statement (1 line)
- Workspace shape / directory tree (~15 lines)
- **Module routing table** -- maps task types to module files
- Specialized workflow triggers
- Interaction style
- Tools available

```markdown
## Module Routing

| Task Type | Module |
|-----------|--------|
| Backlog, tasks, dashboard | `modules/task-mgmt.md` |
| Email, messages, voice, status updates | `modules/communication.md` |
| Triage, validation | `modules/governance.md` |
| Process evaluation, capacity analysis | `modules/evals.md` |
```

### Layer 2: Module files (40-100 lines each)

Extract domain-specific sections into focused files:

```
modules/
├── task-mgmt.md      Backlog flow, task template, dashboard
├── communication.md  Voice patterns, status update format
├── strategy.md       Executive comms, self-promotion frameworks
├── governance.md     Triage rules, priority criteria, scoring
├── evals.md          Process evaluation framework
└── meta.md           Session continuation, file editing patterns
```

Each module starts with a `Load when:` trigger line (2-3 lines header).

### Layer 3: JSONL data logs

For cross-session pattern analysis, use append-only JSONL:

```jsonl
{"_schema": "meeting", "_version": "1.0", "fields": ["date", "participants", "topic", "key_decisions", "action_items", "patterns_noted", "follow_up_by"]}
{"date": "2026-02-25", "participants": ["Alice", "Bob"], "topic": "...", ...}
```

Key rules:
- Schema header as first line (`_schema`, `_version`, `fields`)
- Append only -- never overwrite existing records
- Use `"status": "archived"` instead of deleting records
- Wire logging into existing session-end workflows (e.g., /done skill)

Useful log files for a personal work OS:
- `meetings.jsonl` -- significant meetings where decisions were made
- `governance-learnings.jsonl` -- per-cycle governance patterns and corrections
- `decisions.jsonl` -- key decisions with check_back dates

### @import syntax requirement

@imports in Claude Code require plain file paths. **Wikilink syntax breaks silently.**

```markdown
# WRONG -- silently fails, loads nothing
@personal-os/Knowledge/[[CONTEXT-INDEX]].md

# CORRECT
@personal-os/Knowledge/CONTEXT-INDEX.md
```

There is no error message when an @import fails -- the file simply doesn't load. Symptoms: context instructions not being followed despite being documented.

## Verification

After splitting:
- Brain file: count lines, should be 60-120
- Module files: each should be 40-100 lines (strategy/communication may be up to 230 if content is genuinely dense)
- Run a session and confirm Claude loads the right module for the task type
- Test @imports by referencing a specific piece of content from the imported file

## Example

Before: `AGENTS.md` at 1,163 lines with domain-specific rules at line ~600.

After:
```
AGENTS.md          115 lines  (routing only)
modules/
  task-mgmt.md      85 lines
  communication.md  95 lines
  strategy.md      230 lines
  governance.md     70 lines
  evals.md          75 lines
  meta.md          175 lines
```

Domain rules now load only for relevant sessions.

## Notes

- strategy.md being 230 lines is acceptable -- the strategic communication subsections are genuinely dense. If issues arise, split into `strategy-positioning.md` and `strategy-checklists.md`.
- CONTEXT-INDEX.md serves as a separate routing layer above AGENTS.md -- it maps task types to knowledge files. AGENTS.md maps task types to module files. Both are valid layers in the hierarchy.
- The architecture mirrors: `CLAUDE.md` (repo) -> `AGENTS.md` (brain) -> `modules/` (domain) -> `Knowledge/` (data).
- Module files should be extracted verbatim, not paraphrased -- paraphrasing introduces drift.

## References

- Article: "The File System Is the New Database" by Muratcan Koylan (Feb 2026) -- source of U-shaped attention and progressive disclosure concepts
- Anthropic best practices: CLAUDE.md files over 50-80 lines dilute instruction following
