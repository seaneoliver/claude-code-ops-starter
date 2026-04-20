---
name: wrap
description: |
  Safe git commit and push workflow. Use when the user wants to commit and push
  changes at the end of a session. Shows diff summary first, asks for a commit
  message (or suggests one based on context), stages all changes, commits, then
  offers to push if a remote is configured. Always shows what will be committed
  before doing it.
version: 1.0.0
date: 2026-03-03
---

# /wrap — Safe Commit and Push

## What This Skill Does

1. Shows the current git status and a diff summary (what changed, not the full diff)
2. Suggests a commit message based on what's changed; asks you to confirm or replace it
3. Stages all tracked and untracked changes
4. Creates the commit
5. Checks for a remote and offers to push

---

## Step 1: Show the current state

Run these three commands and display the results clearly:

```bash
git status
git diff --stat HEAD
git log --oneline -5
```

Present the output in three labeled sections:

- **Changed files** (git status output)
- **Diff summary** (git diff --stat -- file-level changes and line counts, not full diffs)
- **Recent commits** (last 5, so the message style is visible)

If `git status` shows "nothing to commit, working tree clean", stop here and tell the user there's nothing to commit.

---

## Step 2: Suggest a commit message

Based on:
- The filenames and change counts from the diff summary
- The nature of the content (vault notes, code, config, etc.)
- The last 5 commit messages to match style

Draft a one-line commit message. Keep it under 72 characters. Match the existing commit style (e.g., if commits use lowercase imperative like "vault: auto-commit", follow that pattern).

Use `AskUserQuestion` to present the suggestion and let the user confirm, edit, or replace it:

- Option 1: Use the suggested message (show it as the label)
- Option 2: Let me write my own
- Option 3: Cancel -- don't commit

If the user selects "Let me write my own", ask them to type their message.
If the user selects "Cancel", stop and confirm nothing was committed.

---

## Step 3: Stage and commit

Once you have an approved message, run:

```bash
git add -A
git commit -m "<approved message>"
```

Show the commit output (the short hash and summary line git prints).

---

## Step 4: Push (if remote exists)

Check for a configured remote:

```bash
git remote -v
```

If a remote is configured:
- Show the remote name and URL
- Ask: "Push to `<remote>/<branch>`?" with Yes / No options
- If Yes: run `git push`
- If No: confirm the commit is local only and done

If no remote is configured, skip this step and tell the user the commit is local.

---

## Safety Rules

- **Never skip the diff summary.** Always show Step 1 before committing.
- **Never auto-push.** Always ask before pushing, even if the user seems to expect it.
- **Never use `--force`.** If push fails due to diverged history, report the error and ask what to do.
- **Never commit `.env`, `*.key`, `credentials.*`, or similar secrets.** If any staged file matches these patterns, warn the user and remove it from staging with `git reset HEAD <file>` before proceeding.
- **Match the existing commit style** from git log rather than defaulting to a generic format.

---

## Notes

- This skill is for end-of-session cleanup, not mid-session incremental commits. For that, use `/commit`.
- If the repo has a pre-commit hook that fails, report the hook output and stop. Do not retry or bypass with `--no-verify`.
- This skill works in any git repo -- vault notes, code projects, config repos.
