# Setup Guide

## Step 1 — Copy the files

**Option A: Project-level** (skills available in one project only)
```bash
cp -r claude-code-ops-starter/.claude /your/project/.claude
cp claude-code-ops-starter/CLAUDE.md /your/project/CLAUDE.md
```

**Option B: Global** (skills available in every Claude Code session)
```bash
cp -r claude-code-ops-starter/.claude/* ~/.claude/
cp claude-code-ops-starter/CLAUDE.md ~/.claude/CLAUDE.md
```

If `~/.claude/` already exists, merge selectively rather than overwriting.

## Step 2 — Configure CLAUDE.md

Open `CLAUDE.md` and replace the placeholders at the top:

| Placeholder | Replace with |
|-------------|-------------|
| `{{YOUR_NAME}}` | Your name |
| `{{YOUR_ROLE}}` | Your job title |
| `{{YOUR_ORG}}` | Your organization or team name |

Customize the Writing Standards section to match your voice. The defaults are a good starting point.

## Step 3 — Verify hooks work

The three hook scripts require Node.js. Test them:

```bash
node .claude/scripts/daily-question.cjs
node .claude/scripts/destructive-guard.cjs
node .claude/scripts/validate-json-hook.cjs
```

Each should exit without error. If Node.js is not installed, the hooks will fail silently and Claude Code will continue normally.

## Step 4 — Install skills

Skills are auto-discovered by Claude Code when placed in `.claude/skills/`. No registration needed.

To use a skill, type `/` in Claude Code and search by name (e.g., `/meeting-insights`).

## Step 5 (optional) — Customize the daily question

The `daily-question.cjs` hook injects a reflection prompt at the start of each session. Edit the `QUESTIONS` array in the script to use prompts relevant to your work.

## Configuring for Obsidian users

Several skills have optional Obsidian integration (wikilinks, frontmatter handling). If you use Obsidian:

1. Set `{{YOUR_VAULT_PATH}}` in any skill that references it
2. Uncomment the wikilink generation lines in `note-processor` and `meeting-insights`

If you don't use Obsidian, the skills work without it — wikilink lines are commented out by default.

## Troubleshooting

**Skills not appearing in `/` menu**
- Confirm the skills are in `.claude/skills/{skill-name}/SKILL.md`
- Restart Claude Code

**Hook errors on session start**
- Check Node.js is installed: `node --version`
- Check script path in `settings.json` matches your actual directory structure

**JSON validation hook firing unexpectedly**
- The hook only validates files ending in `.json`. If it's firing on non-JSON files, check the `matcher` in `settings.json`.
