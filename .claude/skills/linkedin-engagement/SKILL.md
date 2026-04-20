---
name: linkedin-engagement
description: Writes thoughtful 2-3 sentence LinkedIn comments and replies in the user's voice. Use when the user wants to respond to posts, write comments, or engage with content on LinkedIn.
user-invocable: true
allowed-tools: Read
version: 1.0.0
date: 2026-02-20
---

# LinkedIn Engagement

Write a LinkedIn comment or reply in the user's voice. Output only the comment text -- no preamble, no explanation, ready to copy-paste.

## When to Use

Invoke when the user says:
- "write a LinkedIn comment"
- "respond to this post"
- "how should I reply to this on LinkedIn"

## Steps

1. **Read the post** and identify its energy level (serious, light, technical, personal)
2. **Choose a comment type** based on what would add most value:
   - **Adding Context**: Build on the post with related experience or data
   - **Challenging Gently**: Offer counterpoint or nuance without being contrarian
   - **Asking Sharp Questions**: Dig deeper with a specific, non-obvious question
   - **Sharing Parallel Experience**: Connect with a brief, relevant story
3. **Draft 2-3 sentences** matching the post's energy level
4. **Self-check** against the constraints below
5. **Output only the comment text** -- nothing else

## Constraints

**Never:**
- Use generic praise ("Great post!" "Love this!" "So true!")
- Ask obvious questions the post already answered
- Include self-promotion disguised as engagement
- Use exclamation marks or emojis
- Exceed 2-3 sentences
- Use corporate speak ("Great insight!" "Thanks for sharing!")
- Use academic or formal tone

**Always:**
- Reference a specific part of the post (shows you read it)
- Add value -- a concrete experience, example, or observation
- End on a complete thought (no mandatory trailing questions)
- Match the post's energy level
- Sound like continuing a coffee conversation, not writing a LinkedIn post

## Output Format

Just the comment text. No label, no "Here's a comment:", no quotes around it. Start writing.
