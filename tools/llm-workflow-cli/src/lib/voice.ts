/**
 * Voice notification integration with VoiceRouter
 */

import { execSync } from 'child_process';

export function announceVoice(message: string, voice: string = 'default'): void {
  try {
    // Use VoiceRouter CLI if available
    execSync(`voice-router-cli test ${voice} "${message}"`, {
      stdio: 'ignore',
    });
  } catch (error) {
    // Silently fail if voice-router not available
    // Don't block workflow if voice system is down
  }
}

export function announceTestsPass(): void {
  announceVoice('Tests passing, ready to commit');
}

export function announceTestsFail(): void {
  announceVoice('Tests failed, check errors');
}

export function announceBuildPass(): void {
  announceVoice('Build successful');
}

export function announceBuildFail(): void {
  announceVoice('Build failed, check output');
}

export function announceChunkComplete(chunkTitle: string): void {
  announceVoice(`Chunk complete: ${chunkTitle}`);
}

export function announceFeatureComplete(featureName: string): void {
  announceVoice(`Feature complete: ${featureName}`);
}
