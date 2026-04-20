#!/usr/bin/env node
'use strict';

// destructive-guard.cjs
// PreToolUse hook: blocks dangerous bash commands before execution.
// Reads tool input from stdin as JSON, outputs block decision if dangerous.

const chunks = [];
process.stdin.on('data', c => chunks.push(c));
process.stdin.on('end', () => {
  let command = '';
  try {
    const input = JSON.parse(Buffer.concat(chunks).toString());
    command = input.tool_input?.command || input.command || '';
  } catch (_) {
    process.exit(0); // fail open if input can't be parsed
  }

  const dangerous = [
    { pattern: /git\s+push\s+[^|&;]*--force/i,  label: 'force push' },
    { pattern: /git\s+push\s+-f\b/i,              label: 'force push (-f)' },
    { pattern: /git\s+reset\s+--hard/i,           label: 'git reset --hard' },
    { pattern: /git\s+clean\s+-[a-z]*f/i,         label: 'git clean -f' },
    { pattern: /rm\s+-[a-z]*r[a-z]*f\b/i,         label: 'rm -rf' },
    { pattern: /rm\s+-[a-z]*f[a-z]*r\b/i,         label: 'rm -fr' },
    { pattern: /Remove-Item\s.*-Recurse.*-Force/i, label: 'Remove-Item -Recurse -Force' },
    { pattern: /DROP\s+TABLE\b/i,                  label: 'DROP TABLE' },
    { pattern: /DROP\s+DATABASE\b/i,               label: 'DROP DATABASE' },
    { pattern: /git\s+branch\s+-D\b/i,             label: 'git branch -D (force delete)' },
  ];

  for (const { pattern, label } of dangerous) {
    if (pattern.test(command)) {
      // Output a block decision — Claude Code reads this and shows the reason
      process.stdout.write(JSON.stringify({
        decision: 'block',
        reason: `Blocked: "${label}" requires explicit user confirmation. Ask the user before running this command.`
      }));
      process.exit(0);
    }
  }

  process.exit(0);
});
