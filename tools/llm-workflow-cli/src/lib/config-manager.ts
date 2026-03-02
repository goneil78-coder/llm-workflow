/**
 * Configuration management
 * Handles .llm-workflow.json in project root
 */

import { existsSync } from 'fs';
import { join } from 'path';
import type { WorkflowConfig } from '../types/index.js';
import { DEFAULT_CONFIG } from '../types/index.js';

export class ConfigManager {
  private config: WorkflowConfig | null = null;
  private configPath: string;

  constructor(cwd: string = process.cwd()) {
    this.configPath = join(cwd, '.llm-workflow.json');
  }

  async loadConfig(): Promise<WorkflowConfig> {
    try {
      if (!existsSync(this.configPath)) {
        return DEFAULT_CONFIG;
      }
      const content = await Bun.file(this.configPath).text();
      const userConfig = JSON.parse(content);

      // Deep merge with defaults
      this.config = this.mergeConfig(DEFAULT_CONFIG, userConfig);
      return this.config;
    } catch (error) {
      console.warn('Failed to load config, using defaults:', error);
      return DEFAULT_CONFIG;
    }
  }

  async saveConfig(config: WorkflowConfig): Promise<void> {
    try {
      await Bun.write(this.configPath, JSON.stringify(config, null, 2));
      this.config = config;
    } catch (error) {
      console.error('Failed to save config:', error);
      throw error;
    }
  }

  async initConfig(): Promise<void> {
    if (existsSync(this.configPath)) {
      console.log('⚠️  Configuration file already exists at:', this.configPath);
      return;
    }
    await this.saveConfig(DEFAULT_CONFIG);
    console.log('✅ Created .llm-workflow.json with default configuration');
  }

  getConfig(): WorkflowConfig {
    return this.config || DEFAULT_CONFIG;
  }

  private mergeConfig(defaults: WorkflowConfig, user: any): WorkflowConfig {
    return {
      workflow: { ...defaults.workflow, ...user.workflow },
      models: { ...defaults.models, ...user.models },
      memory: { ...defaults.memory, ...user.memory },
      voice: { ...defaults.voice, ...user.voice },
      git: { ...defaults.git, ...user.git },
    };
  }
}
