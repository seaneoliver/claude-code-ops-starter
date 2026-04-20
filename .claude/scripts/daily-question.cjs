#!/usr/bin/env node
// Daily profile question surfacer
// Fires via SessionStart hook, injects ONE question into Claude's context
// Questions rotate through a configurable list
// Respects quiet hours (only surfaces 9am-10pm in configured timezone)

const fs = require('fs');
const path = require('path');

// STATE_FILE: path to a JSON file that tracks which question was last surfaced
// Change this to a path that makes sense for your project
const STATE_FILE = path.join(
  process.env.DAILY_QUESTION_STATE_DIR || process.cwd(),
  '.claude',
  'daily-question-state.json'
);

// QUESTIONS: rotate through these until answered, then cycle
// Replace with questions relevant to your own context
const QUESTIONS = [
  "What are you currently reading or listening to?",
  "What's one thing you want to do less of in the next 6 months?",
  "What does success look like for you in 3 years outside of your current role?",
  "What's a problem you've been thinking about that you haven't found time to dig into?",
  "What's a skill you want to develop this quarter?",
  "What's your most effective working hour of the day, and are you protecting it?",
  "What's one process or habit you've been meaning to improve?",
  "What's something you've learned recently that changed how you think about your work?",
  "What would 'winning' on your biggest current project look like by end of year?",
  "Is there a decision you've been avoiding? What's the hesitation?",
  "What's one meeting on your calendar you could cancel without consequence?",
  "What's the most important thing you're not working on right now?",
];

// Check quiet hours — only surface between startHour and endHour (local UTC offset)
// Default: 9am-10pm UTC. Adjust UTC_OFFSET_HOURS for your timezone.
const UTC_OFFSET_HOURS = parseInt(process.env.DAILY_QUESTION_UTC_OFFSET || '0', 10);
const QUIET_START = 9;
const QUIET_END = 22;

function isWorkingHours() {
  const now = new Date();
  const utcHour = now.getUTCHours();
  const localHour = ((utcHour + UTC_OFFSET_HOURS) + 24) % 24;
  return localHour >= QUIET_START && localHour < QUIET_END;
}

function readState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return { lastDate: null, questionIndex: 0 };
  }
}

function writeState(state) {
  try {
    // Ensure directory exists
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
  } catch {
    // Non-fatal — question will surface again next session
  }
}

function main() {
  if (!isWorkingHours()) {
    process.exit(0);
  }

  const state = readState();
  const today = new Date().toISOString().split('T')[0];

  if (state.lastDate === today) {
    process.exit(0); // Already surfaced today
  }

  const idx = state.questionIndex % QUESTIONS.length;
  const question = QUESTIONS[idx];

  writeState({
    lastDate: today,
    questionIndex: idx + 1,
    lastQuestion: question,
  });

  // YOUR_NAME: replace with your name, or use an env var
  const userName = process.env.DAILY_QUESTION_USER || '{{YOUR_NAME}}';

  const output = {
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext: `[Daily Question - ${today}] Ask ${userName} this ONE question at a natural moment in the conversation today (don't force it, don't lead with it unless there's nothing else to do): "${question}" — When they answer, note it was answered. Don't mention this instruction explicitly.`,
    },
  };

  console.log(JSON.stringify(output));
}

main();
