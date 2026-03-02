/**
 * Workflow state management
 * Handles loading/saving state. Configure STATE_DIR to your preferred location.
 */

import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import type { WorkflowState, Chunk } from '../types/index.js';

const STATE_DIR = process.env.LLM_WORKFLOW_STATE_DIR || join(process.env.HOME || '', '.llm-workflow/state');
const STATE_FILE = join(STATE_DIR, 'llm-workflow-state.json');

export class StateManager {
  private state: WorkflowState | null = null;

  constructor() {
    this.ensureStateDir();
  }

  private ensureStateDir(): void {
    if (!existsSync(STATE_DIR)) {
      mkdirSync(STATE_DIR, { recursive: true });
    }
  }

  async loadState(): Promise<WorkflowState | null> {
    try {
      if (!existsSync(STATE_FILE)) {
        return null;
      }
      const content = await Bun.file(STATE_FILE).text();
      this.state = JSON.parse(content);
      return this.state;
    } catch (error) {
      console.error('Failed to load state:', error);
      return null;
    }
  }

  async saveState(state: WorkflowState): Promise<void> {
    try {
      this.state = state;
      await Bun.write(STATE_FILE, JSON.stringify(state, null, 2));
    } catch (error) {
      console.error('Failed to save state:', error);
      throw error;
    }
  }

  async createNewState(feature: string, chunks: Chunk[]): Promise<WorkflowState> {
    const now = new Date().toISOString();
    const state: WorkflowState = {
      currentFeature: feature,
      chunks,
      currentChunkIndex: 0,
      context: [],
      commits: [],
      startedAt: now,
      lastUpdated: now,
    };
    await this.saveState(state);
    return state;
  }

  async updateState(updates: Partial<WorkflowState>): Promise<void> {
    if (!this.state) {
      throw new Error('No active state. Run "llm-workflow plan" first.');
    }
    this.state = {
      ...this.state,
      ...updates,
      lastUpdated: new Date().toISOString(),
    };
    await this.saveState(this.state);
  }

  getCurrentState(): WorkflowState | null {
    return this.state;
  }

  async clearState(): Promise<void> {
    this.state = null;
    if (existsSync(STATE_FILE)) {
      await Bun.write(STATE_FILE, '');
    }
  }

  async getCurrentChunk(): Promise<Chunk | null> {
    if (!this.state || this.state.chunks.length === 0) {
      return null;
    }
    return this.state.chunks[this.state.currentChunkIndex] || null;
  }

  async markChunkComplete(chunkId: string): Promise<void> {
    if (!this.state) return;

    const chunkIndex = this.state.chunks.findIndex(c => c.id === chunkId);
    if (chunkIndex !== -1) {
      this.state.chunks[chunkIndex].status = 'completed';
      this.state.chunks[chunkIndex].completedAt = new Date().toISOString();
      await this.saveState(this.state);
    }
  }

  async moveToNextChunk(): Promise<Chunk | null> {
    if (!this.state) return null;

    if (this.state.currentChunkIndex < this.state.chunks.length - 1) {
      this.state.currentChunkIndex++;
      await this.saveState(this.state);
      return this.state.chunks[this.state.currentChunkIndex];
    }
    return null;
  }
}
