/**
 * Core types for LLM Workflow CLI
 */

export interface WorkflowState {
  currentFeature: string;
  chunks: Chunk[];
  currentChunkIndex: number;
  context: ContextItem[];
  commits: CommitRecord[];
  startedAt: string;
  lastUpdated: string;
}

export interface Chunk {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  estimatedComplexity: 'small' | 'medium' | 'large';
  dependencies: string[]; // IDs of other chunks
  files: string[];
  completedAt?: string;
}

export interface ContextItem {
  type: 'file' | 'directory' | 'url' | 'pattern' | 'constraint';
  path: string;
  description?: string;
  addedAt: string;
}

export interface CommitRecord {
  hash: string;
  message: string;
  chunkId?: string;
  timestamp: string;
}

export interface WorkflowConfig {
  workflow: {
    chunkSize: 'small' | 'medium' | 'large';
    autoCommit: boolean;
    autoTest: boolean;
    humanReview: 'required' | 'optional' | 'disabled';
  };
  models: {
    default: string;
    architecture: string;
    quickfix: string;
    integration: string;
  };
  memory: {
    saveLearnings: boolean;
    learningsPath: string;
  };
  voice: {
    enabled: boolean;
    announceTests: boolean;
    announceBuild: boolean;
  };
  git: {
    autoStage: boolean;
    verifyBeforeCommit: boolean;
  };
}

export interface PlanningOutput {
  feature: string;
  requirements: string[];
  edgeCases: string[];
  technicalConstraints: string[];
  chunks: Omit<Chunk, 'id' | 'status' | 'completedAt'>[];
  risks: string[];
  testingStrategy: string;
}

export const DEFAULT_CONFIG: WorkflowConfig = {
  workflow: {
    chunkSize: 'small',
    autoCommit: true,
    autoTest: true,
    humanReview: 'required',
  },
  models: {
    default: 'claude',
    architecture: 'claude',
    quickfix: 'claude',
    integration: 'claude',
  },
  memory: {
    saveLearnings: true,
    learningsPath: '~/.claude/MEMORY/learnings/llm-workflow/',
  },
  voice: {
    enabled: true,
    announceTests: true,
    announceBuild: true,
  },
  git: {
    autoStage: true,
    verifyBeforeCommit: true,
  },
};
