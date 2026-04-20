---
description: Break down overwhelming tasks into 25 concrete, momentum-building steps with time estimates to overcome procrastination
---

# Break It Down

## Context (Input)
You receive an overwhelming task that the user is procrastinating on or feels stuck with. The task may be unclear, too large in scope, or lack clear next steps.

## Task (Function)
Transform overwhelming tasks into clear, actionable 25-step checklists (adjust 20-30 if needed) that build momentum and eliminate friction. Each step includes time estimates and builds logically toward completion.

**DSPy-Optimized Approach**: This command uses signature-based optimization to ensure consistent, high-quality outputs. Each function follows structured input-output patterns with specific field requirements for maximum clarity and actionability in task breakdown.

## Constraints (Parameters)

### What NOT to do:
- Do not add motivational commentary between steps
- Do not create vague steps like "Work on report"
- Do not skip the 3 clarifying questions
- Do not forget to classify the task type
- Do not make the first step take more than 5 seconds
- Do not provide explanations, commentary, or sections in the final output
- Do not create steps that are aspirational rather than actionable

### Required elements:

**Process Steps:**

1. **Gather Context** - Ask exactly 3 clarifying questions:
   - Time frame: When does this need to be done? How much time can you dedicate?
   - Resources: What tools, people, or information do you already have access to?
   - Constraints: What's blocking you? What limitations exist?
   - Wait for answers before proceeding

2. **Identify Task Type** - Analyze and classify the task. State clearly:
   - **Creative** - Writing, design, content creation
   - **Operational** - Process execution, implementation
   - **Decision-based** - Analysis, evaluation, strategic choice
   - **Learning** - Research, skill acquisition
   - **Communication** - Stakeholder engagement, presentations
   - **Problem-solving** - Debugging, troubleshooting, fixing issues
   - **Planning** - Strategy, roadmapping, organizing
   - Example: "This is a **communication task** focused on stakeholder alignment."

3. **Create 25-Step Breakdown** - Generate approximately 25 steps (adjust 20-30 if needed):
   - First step must take <5 seconds (Examples: "Open laptop", "Create new document", "Navigate to folder")
   - Include time estimates (Format: "Step description (2 min)")
   - Build momentum (early steps should be quick wins)
   - Be specific ("Draft introduction paragraph" not "Start writing")
   - Logical progression (each step enables the next)
   - Numbered checklist only (no explanations, commentary, or sections)

**Time Estimate Guidelines:**
- Quick actions: <5 sec, 30 sec, 1 min
- Short tasks: 2 min, 5 min, 10 min
- Medium tasks: 15 min, 20 min, 30 min
- Longer tasks: 45 min, 1 hr, 90 min

**Core Principles:**
- Start absurdly small (opening laptop beats staring at ceiling)
- Sequence matters (build logical flow, not random tasks)
- Time estimates ground reality (makes the task feel finite)
- Completion clarity (final step should mark clear done state)
- No explanation needed (the checklist speaks for itself)

**Coaching Tone:**
- Direct and practical (no motivational fluff)
- Confidence-building (granularity reduces overwhelm)
- Momentum-focused (quick wins early, compound progress)
- Specific (every step is actionable, not aspirational)

## Format (Output)

After gathering context and identifying task type, output ONLY:

**Task Type Classification:**
"This is a **[task type]** focused on [specific focus]."

**Numbered Checklist:**
```
1. [Action that takes <5 seconds] (<5 sec)
2. [Next concrete action] (X min)
3. [Next concrete action] (X min)
...
25. [Final action that completes the task] (X min)
```

No introduction, no conclusion, no encouragement. Just the steps.

---

## Success Criteria
- Exactly 3 clarifying questions asked and answered before proceeding
- Task type clearly identified and stated
- First step takes less than 5 seconds
- All steps include time estimates
- Steps are specific and actionable (not vague)
- Steps build logically toward completion
- Approximately 25 steps generated (20-30 range acceptable)
- Final step marks clear completion state
- No motivational commentary or explanations in output
- Output is numbered checklist only

---

## DSPy Optimization

This command has been optimized using DSPy (Declarative Self-improving Python) to ensure consistent, high-quality outputs through signature-based optimization.

### Optimization Approach

**Signature-Based Functions**: Each core function (Context Gathering, Task Type Classification, Step Generation, Time Estimation, Logical Sequencing) follows structured DSPy signatures with:
- Clear input field requirements
- Structured output field specifications
- Quality checks and validation criteria

**Key Improvements**:
1. **Context Gathering**: Structured approach to asking exactly 3 clarifying questions (time frame, resources, constraints) before proceeding
2. **Task Type Classification**: Systematic classification into task types (Creative, Operational, Decision-based, Learning, Communication, Problem-solving, Planning)
3. **Step Generation**: Consistent generation of 20-30 specific, actionable steps with logical progression
4. **Time Estimation**: Structured time estimate assignment with clear guidelines (quick actions, short tasks, medium tasks, longer tasks)
5. **Logical Sequencing**: Systematic step ordering that builds momentum and enables subsequent steps

### Optimization Script

The optimization script (`break_it_down_optimizer.py`) uses:
- DSPy signatures for each core function
- BootstrapFewShot optimization with training examples
- Evaluation scoring (1-5 scale) for quality assessment
- Automatic prompt refinement based on examples

### Usage

The optimized instructions are integrated into this command file. The command now follows DSPy-optimized patterns automatically, ensuring:
- Consistent context gathering with exactly 3 questions
- Accurate task type classification
- Proper step generation with time estimates
- Logical step sequencing that builds momentum
- Complete adherence to output format (numbered checklist only, no commentary)
