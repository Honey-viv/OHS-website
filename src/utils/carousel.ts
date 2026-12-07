export const DEFAULT_DRAG_THRESHOLD_PX = 60;
export const AUTO_SLIDE_INTERVAL_MS = 4500;

export function getNextSlideIndex(currentIndex: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (((currentIndex + 1) % total) + total) % total;
}

export function getPrevSlideIndex(currentIndex: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (((currentIndex - 1) % total) + total) % total;
}

/**
 * Resolves the target slide index after a horizontal drag/swipe gesture.
 * Dragging left (negative deltaX <= -threshold) advances to the next slide.
 * Dragging right (positive deltaX >= threshold) moves to the previous slide.
 */
export function resolveDragSlideIndex(
  currentIndex: number,
  deltaX: number,
  total: number,
  thresholdPx: number = DEFAULT_DRAG_THRESHOLD_PX
): number {
  if (total <= 0) {
    return 0;
  }
  if (deltaX <= -thresholdPx) {
    return getNextSlideIndex(currentIndex, total);
  }
  if (deltaX >= thresholdPx) {
    return getPrevSlideIndex(currentIndex, total);
  }
  return ((currentIndex % total) + total) % total;
}

/**
 * Resolves the slide direction (-1 prev, 0 snap back, +1 next) from drag delta.
 */
export function resolveDragDirection(
  deltaX: number,
  thresholdPx: number = DEFAULT_DRAG_THRESHOLD_PX
): -1 | 0 | 1 {
  if (deltaX <= -thresholdPx) {
    return 1;
  }
  if (deltaX >= thresholdPx) {
    return -1;
  }
  return 0;
}

/**
 * Maps a cloned-bookend track index (0..total+1) back to the logical slide index (0..total-1).
 * Track layout: [clone(last), slide(0), slide(1), ..., slide(total-1), clone(first)]
 */
export function getLogicalSlideIndex(trackIndex: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (((trackIndex - 1) % total) + total) % total;
}

/**
 * Returns the progress bar fill percentage from 1/total (e.g. 20%) to total/total (100%).
 */
export function getSlideProgressPercent(
  activeIndex: number,
  total: number
): number {
  if (total <= 0) {
    return 0;
  }
  const normalized = ((activeIndex % total) + total) % total;
  return ((normalized + 1) / total) * 100;
}
