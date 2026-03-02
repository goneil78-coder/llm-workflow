/**
 * Context management for AI interactions
 */

import { existsSync, statSync, readdirSync } from 'fs';
import { join, relative, resolve } from 'path';
import type { ContextItem, WorkflowState } from '../types/index.js';
import { StateManager } from './state-manager.js';

export class ContextManager {
  private stateManager: StateManager;
  private cwd: string;

  constructor(stateManager: StateManager, cwd: string = process.cwd()) {
    this.stateManager = stateManager;
    this.cwd = cwd;
  }

  async addFile(path: string, description?: string): Promise<void> {
    const resolvedPath = resolve(this.cwd, path);

    if (!existsSync(resolvedPath)) {
      throw new Error(`Path does not exist: ${path}`);
    }

    const state = await this.stateManager.loadState();
    if (!state) {
      throw new Error('No active workflow. Run "llm-workflow plan" first.');
    }

    const stats = statSync(resolvedPath);
    const type = stats.isDirectory() ? 'directory' : 'file';

    const contextItem: ContextItem = {
      type,
      path: relative(this.cwd, resolvedPath),
      description,
      addedAt: new Date().toISOString(),
    };

    // Avoid duplicates
    const exists = state.context.some(item => item.path === contextItem.path);
    if (exists) {
      console.log(`⚠️  Context already includes: ${contextItem.path}`);
      return;
    }

    state.context.push(contextItem);
    await this.stateManager.saveState(state);
    console.log(`✅ Added ${type}: ${contextItem.path}`);
  }

  async addPattern(pattern: string, description?: string): Promise<void> {
    const state = await this.stateManager.loadState();
    if (!state) {
      throw new Error('No active workflow. Run "llm-workflow plan" first.');
    }

    const contextItem: ContextItem = {
      type: 'pattern',
      path: pattern,
      description,
      addedAt: new Date().toISOString(),
    };

    state.context.push(contextItem);
    await this.stateManager.saveState(state);
    console.log(`✅ Added pattern: ${pattern}`);
  }

  async addUrl(url: string, description?: string): Promise<void> {
    const state = await this.stateManager.loadState();
    if (!state) {
      throw new Error('No active workflow. Run "llm-workflow plan" first.');
    }

    const contextItem: ContextItem = {
      type: 'url',
      path: url,
      description,
      addedAt: new Date().toISOString(),
    };

    state.context.push(contextItem);
    await this.stateManager.saveState(state);
    console.log(`✅ Added URL: ${url}`);
  }

  async clear(): Promise<void> {
    const state = await this.stateManager.loadState();
    if (!state) return;

    state.context = [];
    await this.stateManager.saveState(state);
    console.log('✅ Context cleared');
  }

  async showContext(): Promise<void> {
    const state = await this.stateManager.loadState();
    if (!state || state.context.length === 0) {
      console.log('No context items added yet.');
      return;
    }

    console.log('\n📦 Current Context:\n');
    state.context.forEach((item, index) => {
      const icon = this.getIcon(item.type);
      console.log(`${index + 1}. ${icon} ${item.path}`);
      if (item.description) {
        console.log(`   ${item.description}`);
      }
    });
    console.log('');
  }

  async packContext(): Promise<string> {
    const state = await this.stateManager.loadState();
    if (!state || state.context.length === 0) {
      return 'No context available.';
    }

    const parts: string[] = [];
    parts.push('# Context for LLM\n');

    for (const item of state.context) {
      if (item.type === 'file') {
        parts.push(`\n## File: ${item.path}\n`);
        const fullPath = join(this.cwd, item.path);
        if (existsSync(fullPath)) {
          const content = await Bun.file(fullPath).text();
          parts.push('```\n' + content + '\n```\n');
        }
      } else if (item.type === 'directory') {
        parts.push(`\n## Directory: ${item.path}\n`);
        const fullPath = join(this.cwd, item.path);
        if (existsSync(fullPath)) {
          const files = this.getDirectoryFiles(fullPath, 2);
          parts.push(files.join('\n') + '\n');
        }
      } else if (item.type === 'pattern') {
        parts.push(`\n## Pattern: ${item.path}\n`);
        if (item.description) {
          parts.push(item.description + '\n');
        }
      } else if (item.type === 'url') {
        parts.push(`\n## Documentation: ${item.path}\n`);
        if (item.description) {
          parts.push(item.description + '\n');
        }
      }
    }

    return parts.join('');
  }

  private getIcon(type: string): string {
    switch (type) {
      case 'file': return '📄';
      case 'directory': return '📁';
      case 'pattern': return '🎨';
      case 'url': return '🔗';
      default: return '📌';
    }
  }

  private getDirectoryFiles(dir: string, maxDepth: number, currentDepth: number = 0): string[] {
    if (currentDepth >= maxDepth) return [];

    const files: string[] = [];
    try {
      const entries = readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        const relativePath = relative(this.cwd, fullPath);
        if (entry.isDirectory()) {
          files.push(`📁 ${relativePath}/`);
          if (currentDepth < maxDepth - 1) {
            files.push(...this.getDirectoryFiles(fullPath, maxDepth, currentDepth + 1));
          }
        } else {
          files.push(`📄 ${relativePath}`);
        }
      }
    } catch (error) {
      // Ignore errors
    }
    return files;
  }
}
