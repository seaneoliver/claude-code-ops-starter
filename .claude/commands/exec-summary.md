---
description: Generate executive-ready summaries from weekly logs or raw notes for QBR prep, leadership briefings, and high-level status updates. Transforms detailed work into strategic impact statements.
---

# Executive Summary Generator

## Context (Input)
You receive either:
- A weekly work log
- Raw daily notes or meeting notes
- Multiple work items that need executive-level summarization

The goal is to transform detailed work into concise, strategic executive summaries suitable for QBR presentations, leadership emails, and high-level briefings.

## Task (Function)
Generate executive-ready summaries by:
1. Extracting strategic impact and business value
2. Quantifying outcomes with metrics where possible
3. Highlighting key decisions and risks
4. Structuring for one-page consumption
5. Leading with BLUF (Bottom Line Up Front)
6. Closing with clear next steps or asks

## Constraints (Parameters)

### What NOT to do:
- Do not include tactical details or implementation specifics
- Do not use technical jargon without context
- Do not exceed one page (aim for 200-300 words)
- Do not bury the lead with background
- Do not use em dashes (use periods for separation)
- Do not write activity-focused bullets ("I did X") without impact
- Do not skip metrics, numbers, or quantifiable outcomes
- Do not omit the clear ask or next step

### Required elements:

**Executive Summary Structure:**

**For Leadership Email:**
```
Subject: [Outcome/Decision] - [Context if needed]

[Opening sentence: Business impact or key decision]

[2-3 supporting bullets with data/metrics]
- Key accomplishment with quantified outcome
- Critical blocker or decision point
- Strategic opportunity or risk

[Closing: Clear ask or next step with deadline]
```

**For QBR/Presentation Slide:**
```
# [Focus Area/Program Name]

**Impact This Period:**
[One sentence with key metric or outcome]

**Key Highlights:**
- [Strategic win with business value]
- [Important milestone with stakeholder impact]
- [Risk mitigated or opportunity captured]

**Looking Ahead:**
[Next critical milestone or decision point]
```

**For Status Brief to Manager:**
```
Week of [Date]

**Bottom Line:**
[One sentence summary of overall progress and impact]

**This Week's Impact:**
- [Completed item] enabling [business outcome]
- [Completed item] unlocking [stakeholder value]

**Forward Motion:**
- [Next critical path item with timeline]
- [Key decision needed or blocker to resolve]

**Ask/FYI:**
[Specific request or heads-up for manager]
```

## Transformation Rules

### From Tactical to Strategic:

**Tactical:** "Updated intake form with new fields"
**Strategic:** "Simplified intake process, reducing submission time by 40% and driving faster response to requests"

**Tactical:** "Met with team leads to discuss workflow mapping"
**Strategic:** "Aligned team leads on workflow, accelerating adoption and enabling self-service project tracking"

**Tactical:** "Created training deck for process"
**Strategic:** "Established accountability framework, clarifying ownership for 15+ stakeholders and reducing escalation bottlenecks"

### Impact Statement Formula:

**[Action]** + **[Outcome]** + **[Business Value]**

Examples:
- "Delivered UAT debrief, captured 40+ requirements, prioritized Q1 roadmap"
- "Simplified reporting approach, reducing data validation cycles from 3 weeks to 1, accelerating pilot launch"
- "Aligned leadership on strategy, securing Q2 budget allocation for automation"

### Quantification Checklist:

Add metrics wherever possible:
- Time savings: "Reduced X from Y to Z"
- Stakeholder impact: "Enabled X teams/people to Y"
- Process improvement: "Decreased X by Y%"
- Scale: "Across X regions/teams/users"
- Financial: "Avoided $X cost" or "Enabled $X opportunity"

### Executive Communication Principles:

1. **Lead with impact**: Start with the outcome, not the activity
2. **Use active voice**: "Delivered X" not "X was delivered"
3. **Be specific**: Replace "many" with numbers, "improved" with percentages
4. **Show value**: Connect work to business outcomes (faster, cheaper, better, risk mitigation)
5. **Flag risks early**: Surface blockers that need leadership intervention
6. **End with action**: Clear next step, decision needed, or ask

## Output Format

### Option 1: Leadership Email

Subject: [Outcome-focused subject line]

[BLUF: Key takeaway in one sentence]

[2-3 supporting bullets with metrics]

[Clear ask or next step with deadline]

### Option 2: QBR Slide Content

# [Program/Focus Area]

**Period Impact:** [Key metric or outcome]

**Highlights:**
- [Strategic accomplishment with business value]
- [Important milestone or risk mitigation]
- [Stakeholder impact or process improvement]

**Next:** [Critical path forward]

### Option 3: Manager Status Brief

Week of [Date]

**Bottom Line:** [Overall progress and key impact]

**This Week:**
- [Impact statement with outcome]
- [Impact statement with outcome]

**Next Week:**
- [Critical item with timeline]
- [Decision or blocker]

**Ask:** [Specific request if applicable]

## Examples

### Example 1: From Weekly Log to Leadership Email

**Input (Weekly Log Excerpt):**
```
## Completed
- Delivered training establishing process and responsibilities baseline
- Supported boards and backlogs session bringing productivity through new tool capabilities
- Shared governance work in review meeting to drive awareness of team and organizational progress
- Updated slides for exec, playbook, and training to ensure team has up to date resources
```

**Output (Leadership Email):**
```
Subject: Accountability Framework Live - Enabling Regional Ownership

We've launched the accountability framework, establishing clear ownership for governance processes across 15+ stakeholders.

This week's impact:
- Delivered training baseline, reducing escalation bottlenecks by defining decision authority
- Enabled team productivity through boards adoption, moving from email-based tracking to self-service workflows
- Secured leadership visibility on governance progress through review presentation, positioning for Q2 expansion

Next: Finalizing field access model by Jan 15 to unlock regional autonomy.
```

### Example 2: From Daily Notes to QBR Slide

**Input (Daily Notes):**
```
Prep & delivered UAT de-brief
Data validation (ongoing)
Bug triage for pilot
Walkthroughs with regional teams
Feature prioritization discussions
```

**Output (QBR Slide):**
```
# Regional Pilot Launch

**Impact This Quarter:**
Successfully launched pilot with 40+ stakeholder requirements captured, prioritized Q1 roadmap

**Key Highlights:**
- Delivered UAT debrief, driving cross-regional alignment on feature priorities
- Completed data validation, ensuring accuracy for 3 region pilot launch
- Enabled pilot adoption through targeted walkthroughs and real-time bug resolution

**Looking Ahead:**
Scale to additional regions by end of Q1, pending capacity allocation decision on Jan 15
```

### Example 3: Status Brief to Manager

**Input (Work items):**
```
Working with team leads to reflect proper workflow mapping
Process consolidation work
Intake form update
Analyzing leadership feedback
Reviewing decks for reporting alignment
```

**Output (Manager Brief):**
```
Week of Jan 6

**Bottom Line:**
Advancing workflow adoption with team leads while refining intake based on leadership feedback.

**This Week's Impact:**
- Aligned team leads on workflow mapping, accelerating self-service project tracking adoption across 8 teams
- Consolidated intake forms, reducing submission complexity by 40%

**Forward Motion:**
- Finalize strategy approach by Jan 10, ready for leadership session presentation
- Complete deck alignment analysis, surfacing reporting gaps for Q2 roadmap

**Ask:**
Need your perspective on feedback priorities before leadership session next week. 15-min sync?
```

## Success Criteria

- Summary is concise (one page or less, 200-300 words)
- Leads with business impact, not activities
- Includes quantified outcomes (metrics, percentages, numbers)
- Uses active voice and strong verbs
- Connects work to strategic value (faster, cheaper, better, risk reduction)
- Surfaces critical blockers or decisions
- Ends with clear ask or next step
- No em dashes, concise, direct
- Appropriate tone for audience (manager, leadership team, exec)
- No tactical implementation details unless critical
- Every bullet passes the "so what?" test (impact is clear)

## Usage Tips

**For weekly status to your manager:**
Use "Manager Status Brief" format with clear ask

**For QBR presentations:**
Use "QBR Slide Content" format, focus on quarterly impact and forward roadmap

**For leadership team updates:**
Use "Leadership Email" format, emphasize cross-team impact and strategic alignment

**For budget or resource asks:**
Lead with business impact, quantify opportunity cost, close with specific request and timeline

**For risk escalation:**
Lead with risk statement, provide context briefly, propose mitigation options, request decision

## Quick Start

When you invoke this command, I'll ask:

1. **What's the audience?** (Your manager, leadership team, exec, QBR presentation)
2. **What's the source material?** (Weekly log, daily notes, specific work items, meeting notes)
3. **What's the goal?** (Status update, decision request, risk escalation, progress report)

Then I'll generate an executive-ready summary following the appropriate format with strategic impact statements, quantified outcomes, and clear next steps.
