/**
 * Pure, deterministic helpers for staggered scroll-reveal delays
 * and micro-interaction icon rotations.
 */

export const DEFAULT_STAGGER_STEP_MS = 75;
export const DEFAULT_MAX_STAGGER_MS = 450;

export function getStaggerDelayMs(
  index: number,
  stepMs: number = DEFAULT_STAGGER_STEP_MS,
  maxMs: number = DEFAULT_MAX_STAGGER_MS
): number {
  if (!Number.isFinite(index) || index <= 0) {
    return 0;
  }
  return Math.min(Math.floor(index) * stepMs, maxMs);
}

export function getThemeIconRotation(toggleCount: number): number {
  if (!Number.isFinite(toggleCount) || toggleCount <= 0) {
    return 0;
  }
  return Math.floor(toggleCount) * 180;
}
