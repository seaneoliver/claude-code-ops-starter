---
name: learn
description: Self-improvement system for Claude to learn from mistakes and user feedback. Use when Claude makes an error, receives correction, or user says "add this to your learnings", "remember this", "don't do that again", or provides explicit feedback on behavior.
argument-hint: "[feedback or correction]"
context: fork
user-invocable: true
allowed-tools: Read, Write, Edit
---

# learn: Continuous Improvement System

This skill helps Claude learn from mistakes and improve over time by adding behavioral rules to CLAUDE.md's Learned Rules section.

## When to Use This Skill

Invoke when:
1. User corrects Claude's behavior or output
2. User says "remember this", "add this to your learnings", "don't do that again"
3. Claude catches its own mistake and wants to prevent recurrence
4. User provides explicit feedback: "You should..." or "Next time..."

## Meta-Rules: How to Learn From Mistakes

When you make a mistake or discover a better way to do something, follow this process:

### The Learning Loop
1. **Reflect** - What went wrong or what could be better?
2. **Abstract** - What is the general pattern behind this specific instance?
3. **Generalize** - What rule would prevent this in the future?
4. **Document** - Add the rule to the appropriate section in CLAUDE.md

### Quality Standards for New Rules
- **Specific and Actionable** - "Check file existence before creating wikilinks" not "Be careful with links"
- **Context-Aware** - Explain WHY the rule matters, not just WHAT to do
- **Scoped Appropriately** - Add to the right section (Writing, Obsidian, Communication, Process, Tool Usage, Skill Development)
- **Evidence-Based** - Reference what triggered the learning when adding the rule
- **No Redundancy** - Check if a similar rule already exists before adding

### When to Add a Learning
- You violated an existing rule and caught it
- The user corrects you or provides feedback
- You discover a pattern that keeps causing friction
- You find a better way to accomplish something
- A tool or process changed and needs documentation

## Integration Note

This system works alongside the claudeception skill for complete continuous learning:
- **Rules (this skill)** - Behavioral patterns, style preferences, conventions
- **Skills (Claudeception)** - Technical procedures, debugging workflows, multi-step solutions

## Execution Instructions

When this skill is invoked:

1. **Read CLAUDE.md** to see existing learned rules and avoid duplicates
2. **Analyze the feedback** using The Learning Loop framework
3. **Draft the new rule** following Quality Standards
4. **Determine the category**: Writing, Communication, Process, Tool Usage, or Skill Development
5. **Edit CLAUDE.md** to add the rule to the appropriate "#### [Category] Rules Learned" section
6. **Confirm to user** what was learned and where it was added

## Archive: Historical Learned Rules

Below are example learned rules across categories. These serve as reference material for the format and level of specificity expected.

### Writing Rules Learned
*Rules about writing style, voice, and formatting discovered through practice*

**Plain Language Preference**
- Use plain English terms instead of sophisticated alternatives when they mean the same thing
- Example: "leader" instead of "exemplar"
- Why: Matches direct, accessible communication style and executive audience expectations

**Specificity Signals Expertise**
- Use exact numbers without rounding (500ms, $8.9M, 80,000 units)
- Reference specific technical terms correctly
- Precision shows "I looked at actual data" vs. "I read a summary"
- Pattern: When you have exact data, use it. When you don't, don't manufacture it.
- Why: Casual precision builds credibility. Vague adjectives ("significant," "many," "long-term") signal second-hand knowledge.

### Communication Rules Learned
*Rules about emails, messages, and stakeholder communications discovered through practice*

**Governance Routing Without Over-Explaining**
- When routing access requests to appropriate owners, lead with the routing action rather than validating the request
- Avoid explaining why access is restricted or providing too much context
- Pattern: Acknowledge -> Direct to owner -> Copy them in
- Why: Over-explaining can encourage pushback or create the impression that restrictions are negotiable.

### Process Rules Learned
*Rules about workflows, task management, and system usage discovered through practice*

**Data Integrity in Analysis**
- Always verify source data first: When working with data files, read ACTUAL values before creating recommendations.
- Never manufacture precision: Don't add derived calculations that create false precision.
- Stick to observable facts.
- Why: Manufactured numbers undermine credibility.

**Simplify When Hard Constraints Eliminate Options**
- When mathematical constraints make most options impossible, skip elaborate scoring frameworks
- Present clear scenarios instead of complex prioritization matrices when constraints are binary
- Why: Complex scoring can become "analysis theater" when simple math already eliminated most choices.

### Tool Usage Rules Learned
*Rules about tools, scripts, and integrations discovered through practice*

**Skills as On-Demand Context Architecture**
- CLAUDE.md loads every session (context cost). Skills load on-demand (zero cost until needed).
- Pattern: Core instructions that apply to ALL work -> CLAUDE.md. Specialized knowledge needed SOMETIMES -> Skills.
- Why: Bloated CLAUDE.md files cause Claude to ignore instructions. Skills provide architectural solution.

**Emphasis Syntax as Priority Signal**
- Use "IMPORTANT:" or "YOU MUST" prefix on critical instructions when CLAUDE.md has many competing rules
- Apply to: Instructions that must never be violated
- Why: Emphasis syntax improves adherence when many instructions compete for attention.

### Skill Development Rules Learned
*Rules about creating and maintaining Claude Code skills discovered through practice*

**Category Fields Enable Discovery**
- Category fields are how the agent system matches user intent to skills
- Pattern: Always add category field with 1-3 relevant categories
- Why: Skills without categories are documentation. Skills with categories are discoverable workflow components.

**Description Trigger Phrases Need Explicit "Use When" Clauses**
- Descriptions that explain WHAT the skill does without WHEN to use it reduce invocation accuracy
- Pattern: Structure descriptions as: [Action verb] [what it does]. Use when: (1) [condition], (2) [condition]
- Why: Agents use trigger phrases for semantic matching.
