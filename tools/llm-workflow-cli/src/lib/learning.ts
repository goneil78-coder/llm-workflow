/**
 * Learning insights logger
 * Saves to ~/.claude/MEMORY/learnings/llm-workflow/
 */

import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const LEARNINGS_DIR = join(process.env.HOME || '', '.claude/MEMORY/learnings/llm-workflow');

export async function logLearning(insight: string): Promise<void> {
  // Ensure directory exists
  if (!existsSync(LEARNINGS_DIR)) {
    mkdirSync(LEARNINGS_DIR, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/:/g, '-');
  const filename = `learning-${timestamp}.md`;
  const filepath = join(LEARNINGS_DIR, filename);

  const content = `# Learning Insight

**Date:** ${new Date().toISOString()}

## Insight

${insight}

---

*Logged via llm-workflow CLI*
`;

  await Bun.write(filepath, content);
  console.log(`✅ Learning logged to: ${filename}`);
}

export async function getRecentLearnings(count: number = 5): Promise<string[]> {
  if (!existsSync(LEARNINGS_DIR)) {
    return [];
  }

  const files = await Array.fromAsync(
    Bun.file(LEARNINGS_DIR).text()
  ).catch(() => []);

  // This is a simplified version - in practice you'd read the directory
  return [];
}
