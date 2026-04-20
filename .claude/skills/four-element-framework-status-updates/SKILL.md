---
name: four-element-framework-status-updates
description: |
  Transform activity-focused work descriptions into strategic impact statements
  using Four-Element Framework (Problem-Stakes-Decisions-Impact). Use when:
  (1) writing weekly status updates or performance reviews, (2) converting "I worked
  on X" into executive-ready bullets, (3) extracting strategic value from routine work,
  (4) status bullets exceed 15 words or lack impact. Produces 10-15 word bullets with
  strong verbs and measurable outcomes. Essential for senior IC strategic positioning.
author: Claude Code
version: 2.0.0
date: 2026-01-23
---

# Four-Element Framework for Status Updates

## Procedure

**Step 1 - Check if input qualifies.** See `rules/problem-and-context.md` for trigger conditions.

**Step 2 - Run pre-flight checks.** See `rules/pre-flight-checks.md` before starting.

**Step 3 - Extract the four elements for each accomplishment.**

For each item in the input, extract:

1. **Problem Solved** - What was broken, unclear, or inefficient? Extraction prompts: What pain point did this address? What gap existed before?

2. **Stakes** - Why did it matter? (business impact, risk, opportunity cost) Extraction prompts: What was at risk? What business value was being lost?

3. **Key Decisions** - What critical choices were made? What trade-offs were navigated? Extraction prompts: What approaches were considered? What was chosen and why?

4. **Impact** - What measurable outcomes resulted? Extraction prompts: What changed? What metrics improved? What's now possible that wasn't before?

**Step 4 - Construct the bullet.** Apply the formula and verb categories in `templates/bullet-construction.md`.

**Step 5 - Run verification assertions.** See `rules/verification-and-assertions.md` for the full quality checklist and assertion rules.

**Step 6 - Handle failures.** If any bullet fails assertions after two attempts, follow `failure-protocol.md`.

## Supporting Files

- `rules/problem-and-context.md` - Problem definition and trigger conditions
- `rules/pre-flight-checks.md` - Three checks to run before starting
- `rules/verification-and-assertions.md` - Quality checklist and output assertions
- `templates/bullet-construction.md` - Verb categories, formula, compression techniques
- `examples/intake-form-simplification.md` - Before/after with four-element extraction
- `examples/form-redesign.md` - Before/after with four-element extraction
- `examples/consolidation-planning.md` - Before/after with four-element extraction
- `examples/complete-workflow.md` - Full end-to-end worked example
- `calibration.md` - When not to use, common pitfalls, IC positioning
- `failure-protocol.md` - Retry logic and failure message template
- `references.md` - Integration workflows and related skills
