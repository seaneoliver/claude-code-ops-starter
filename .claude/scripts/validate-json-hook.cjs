#!/usr/bin/env node
// PostToolUse hook: validates .json files after Claude edits them
// Reads stdin JSON payload, extracts file path, attempts JSON.parse

const fs = require('fs');

let raw = '';
process.stdin.on('data', chunk => (raw += chunk));
process.stdin.on('end', () => {
  try {
    const payload = JSON.parse(raw);
    const filePath =
      (payload.tool_input && payload.tool_input.file_path) ||
      (payload.tool_response && payload.tool_response.filePath);

    if (!filePath || !filePath.endsWith('.json')) {
      process.exit(0);
    }

    try {
      JSON.parse(fs.readFileSync(filePath, 'utf8'));
      // Valid — silent success
      process.exit(0);
    } catch (parseErr) {
      // Output systemMessage so Claude Code shows it in the UI
      process.stdout.write(
        JSON.stringify({ systemMessage: `Warning: Invalid JSON in ${filePath}: ${parseErr.message}` })
      );
      process.exit(0); // Non-blocking — just warn, don't stop
    }
  } catch (_) {
    process.exit(0);
  }
});
