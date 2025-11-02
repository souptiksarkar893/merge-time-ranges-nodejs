/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Handle edge cases
  if (!ranges || ranges.length === 0) {
    return [];
  }

  if (ranges.length === 1) {
    return ranges;
  }

  // Step 1: Sort ranges by start time
  const sortedRanges = ranges.slice().sort((a, b) => a[0] - b[0]);

  // Step 2: Merge ranges
  const merged = [sortedRanges[0]];

  for (let i = 1; i < sortedRanges.length; i++) {
    const currentRange = sortedRanges[i];
    const lastMerged = merged[merged.length - 1];

    // Calculate the gap between the last merged range and current range
    const gap = currentRange[0] - lastMerged[1];

    // Check if ranges overlap, touch, or are within threshold
    // Ranges overlap/touch if gap <= 0
    // Ranges are close enough if gap <= threshold
    if (gap <= threshold) {
      // Merge: extend the end of the last merged range
      lastMerged[1] = Math.max(lastMerged[1], currentRange[1]);
    } else {
      // No overlap or gap too large: add as new range
      merged.push(currentRange);
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges
};
