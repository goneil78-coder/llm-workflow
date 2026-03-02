/**
 * Git operations for workflow checkpoints
 */

import { execSync } from 'child_process';

export class GitOps {
  private cwd: string;

  constructor(cwd: string = process.cwd()) {
    this.cwd = cwd;
  }

  private exec(command: string): string {
    try {
      return execSync(command, {
        cwd: this.cwd,
        encoding: 'utf-8',
        stdio: ['pipe', 'pipe', 'pipe'],
      }).trim();
    } catch (error: any) {
      throw new Error(`Git command failed: ${error.message}`);
    }
  }

  isGitRepo(): boolean {
    try {
      this.exec('git rev-parse --git-dir');
      return true;
    } catch {
      return false;
    }
  }

  hasChanges(): boolean {
    try {
      const status = this.exec('git status --porcelain');
      return status.length > 0;
    } catch {
      return false;
    }
  }

  getStatus(): string {
    return this.exec('git status');
  }

  getDiff(): string {
    try {
      return this.exec('git diff');
    } catch {
      return '';
    }
  }

  getStagedDiff(): string {
    try {
      return this.exec('git diff --staged');
    } catch {
      return '';
    }
  }

  stageAll(): void {
    this.exec('git add -A');
  }

  stageFiles(files: string[]): void {
    const fileList = files.join(' ');
    this.exec(`git add ${fileList}`);
  }

  commit(message: string): string {
    const sanitizedMessage = message.replace(/"/g, '\\"');
    return this.exec(`git commit -m "${sanitizedMessage}"`);
  }

  createCheckpoint(description: string): string {
    if (!this.hasChanges()) {
      throw new Error('No changes to commit');
    }
    this.stageAll();
    const message = `checkpoint: ${description}\n\nCo-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>`;
    return this.commit(message);
  }

  getRecentCommits(count: number = 5): string {
    return this.exec(`git log -${count} --oneline`);
  }

  getCurrentBranch(): string {
    return this.exec('git rev-parse --abbrev-ref HEAD');
  }

  getLastCommitHash(): string {
    return this.exec('git rev-parse HEAD');
  }

  rollback(): void {
    this.exec('git reset --hard HEAD~1');
  }
}
