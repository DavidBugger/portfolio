/**
 * Pure eased progress calculation for the studio PageLoader.
 * Caps smoothly at 92% while waiting for document readiness, with a hard failsafe ceiling.
 */
export function computeLoaderProgress(
  elapsedMs: number,
  durationMs: number,
  isDocumentReady: boolean,
  maxWaitMs = 2400
): number {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= 0) return 0;
  if (!Number.isFinite(durationMs) || durationMs <= 0) return 100;

  const rawRatio = Math.min(1, elapsedMs / durationMs);
  // Smooth ease-out-cubic deceleration
  const eased = 1 - Math.pow(1 - rawRatio, 3);
  const rawPercent = Math.round(eased * 100);

  const reachedFailsafe = Number.isFinite(maxWaitMs) && maxWaitMs > 0 && elapsedMs >= maxWaitMs;
  if (!isDocumentReady && !reachedFailsafe) {
    return Math.min(92, rawPercent);
  }

  return Math.min(100, rawPercent);
}

/**
 * Format numeric progress (0..100) into a crisp tabular display string ("00" .. "100").
 */
export function formatLoaderPercent(progress: number): string {
  if (!Number.isFinite(progress)) return "00";
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  return clamped < 10 ? `0${clamped}` : String(clamped);
}
