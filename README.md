# Claude Code Ops Starter Kit

A Claude Code setup for operations professionals, BI leads, and project managers. Clone it, configure your name and role, and have a working AI assistant in under 10 minutes.

## What's included

**19 skills** — reusable slash-command workflows for impact writing, meeting intelligence, executive communication, and process strategy.

**9 commands** — quick slash commands for common tasks: Minto restructure, exec summaries, goal setting, handoffs, and more.

**6 agents** — specialized subagents for business analysis, executive communication, content writing, fact-checking, PRD creation, and process design.

**3 hooks** — automatic safety and quality gates: a daily reflection prompt, a destructive-command guard, and a JSON validation check.

## Quick start

```bash
# 1. Clone the repo
git clone https://github.com/seaneoliver/claude-code-ops-starter.git

# 2. Copy .claude/ into your project directory (or ~/.claude/ for global use)
cp -r claude-code-ops-starter/.claude /your/project/.claude

# 3. Copy CLAUDE.md into your project root
cp claude-code-ops-starter/CLAUDE.md /your/project/CLAUDE.md

# 4. Edit CLAUDE.md — fill in the {{VARIABLES}} at the top
```

See [SETUP.md](SETUP.md) for detailed configuration steps.

## Skills

| Skill | What it does |
|-------|-------------|
| `four-element-framework-status-updates` | Converts work items into 10-15 word impact statements |
| `status-update-generator` | Transforms raw notes into executive-ready status updates |
| `meeting-insights` | Extracts takeaways, actions, and follow-up drafts from meeting notes |
| `note-processor` | Converts raw notes or transcripts into clean, structured summaries |
| `sr-director-outreach` | Drafts first-touch emails to senior leadership without common anti-patterns |
| `frustrated-communication-deescalation` | Rewrites frustrated drafts into professional communications |
| `cross-functional-layer-naming` | Prevents ambiguity when raising concerns in mixed-audience meetings |
| `internal-process-adoption-strategy` | Framework for driving formal process adoption against informal alternatives |
| `reorg-positioning-framework` | Repositions your work and goals during org changes |
| `prompt-coach` | Optimizes prompts using the KERNEL framework |
| `minto` | Applies the Pyramid Principle to any content |
| `napkin` | Per-repo session memory for corrections and working patterns |
| `learn` | Codifies corrections into CLAUDE.md rules in real time |
| `learn-from-mistake` | Processes corrections into durable behavioral rules |
| `continuous-learning` | Reviews and consolidates CLAUDE.md learning entries |
| `context-file-architecture` | Structures CLAUDE.md for large, complex projects |
| `agentic-engineering` | Agentic workflow patterns with model tier routing |
| `exec-review` | Builds leader review profiles and simulates executive feedback |
| `wrap` | Safe git commit and push workflow |
| `linkedin-engagement` | Writes LinkedIn comments in your voice |

## Commands

| Command | What it does |
|---------|-------------|
| `/minto` | Restructure any content using the Pyramid Principle |
| `/exec-summary` | Generate an executive summary |
| `/write-like-me` | Write in your established voice |
| `/goal-setting` | Structure a goal-setting conversation |
| `/handoff` | Document a session or task handoff |
| `/plan-opus` | Plan a complex task using Opus |
| `/wrap-up` | Close out a session with next steps |
| `/break-it-down` | Decompose a complex topic or task |
| `/parallel` | Run independent subtasks in parallel |

## Requirements

- [Claude Code](https://claude.ai/code) (CLI or VS Code extension)
- Node.js 18+ (for hook scripts)
