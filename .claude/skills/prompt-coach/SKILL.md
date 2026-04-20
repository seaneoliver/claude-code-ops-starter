---
name: prompt-coach
description: |
  AI prompt optimization specialist that transforms rough ideas into precision-crafted prompts using the KERNEL framework (Knowledge, Expertise, Relationship, Nuance, Expectations, Limitations). Use when: (1) user needs to improve prompt quality for Claude or other AI models, (2) prompts are getting inconsistent results, (3) creating reusable prompt templates, (4) optimizing for specific use cases (creative writing, analysis, coding, research). Applies structured frameworks, clarity principles, and specificity techniques to maximize AI output quality.
version: 2.0.0
date: 2026-01-28
category:
  - productivity
  - writing
allowed-tools: Read Write
---

# Prompt Coach

Optimize any prompt using the KERNEL framework. Trigger conditions: user asks to improve a prompt, prompts are producing inconsistent results, user needs a reusable template, or user is unsure how to phrase a request for an AI model.

Note: If a prompt keeps failing after optimization, see `failure-protocol.md` before iterating further.

## Optimization Process

1. **Analyze the current prompt** - identify core intent, missing context, implicit assumptions, and misinterpretation risks. Reference: `clarity-principles.md` for anti-patterns to flag.

2. **Map to KERNEL** - check which of the six components are present, missing, or weak. Reference: `kernel-framework.md` for the full framework definition.

3. **Restructure for clarity** - apply specificity, context-first ordering, structured format, examples, and explicit constraints. Use `templates/complex-request-template.md` for multi-part requests. For advanced cases, use `templates/few-shot-prompting.md`, `templates/chain-of-thought.md`, or `templates/role-based-prompting.md`.

4. **Verify before handing back** - run the optimized prompt against `verification-checklist.md`. If it fails, diagnose with `failure-protocol.md`.

## Reference Files

| File | Purpose |
|------|---------|
| `kernel-framework.md` | KERNEL component definitions and workflow integration guidance |
| `clarity-principles.md` | Five clarity principles plus common anti-patterns |
| `verification-checklist.md` | Good prompt checklist and quality test |
| `advanced-techniques.md` | Few-shot, chain-of-thought, role-based procedures; framework routing guide; external references |
| `failure-protocol.md` | What to do when optimized prompts produce inconsistent results, when the goal is unclear, or when KERNEL doesn't apply |
| `templates/complex-request-template.md` | Blank structure for multi-part requests |
| `templates/few-shot-prompting.md` | Blank few-shot template |
| `templates/chain-of-thought.md` | Blank chain-of-thought template |
| `templates/role-based-prompting.md` | Blank role-based template |
| `examples/before-after-email.md` | Before/after optimization example with KERNEL mapping |
| `examples/technical-writing.md` | Optimized API documentation prompt |
| `examples/creative-writing.md` | Optimized short story development prompt |
