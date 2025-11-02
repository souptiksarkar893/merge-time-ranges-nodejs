# Time Range Merger - Node.js Module

This Node.js module provides a function to merge overlapping or close time ranges based on a given threshold.

## Problem Description

Given an array of time ranges representing when a system was active, this module merges all ranges that overlap or are separated by gaps smaller than a specified threshold into non-overlapping, sorted intervals.

## Installation

No external dependencies are required. Simply copy the `mergeTimeRanges.js` file to your project.

## Usage

```javascript
const { mergeTimeRanges } = require('./mergeTimeRanges.js');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

const merged = mergeTimeRanges(ranges, threshold);
console.log(merged);
// Output: [[1000, 2000], [2500, 4100], [8000, 9500]]
```

## API

### `mergeTimeRanges(ranges, threshold)`

Merges discontinuous time ranges within a given threshold.

**Parameters:**
- `ranges` (Array<[number, number]>): Array of [start, end) ranges (unsorted, may overlap)
- `threshold` (number): Max gap (in milliseconds) allowed between ranges to still be merged

**Returns:**
- Array<[number, number]>: Sorted, non-overlapping merged ranges

**Important Notes:**
- Each range is [start, end) where start is inclusive and end is exclusive
- Ranges may be provided in any order
- Ranges that overlap or are within the threshold distance will be merged
- The returned ranges are sorted by start time

## Algorithm

1. **Sort**: Sort all ranges by their start time
2. **Merge**: Iterate through sorted ranges and merge:
   - If gap between current range and last merged range ≤ threshold, merge them
   - Otherwise, add current range as a new separate range
3. **Return**: Return the merged, non-overlapping ranges

**Time Complexity**: O(n log n) due to sorting
**Space Complexity**: O(n) for storing the result

## Testing

Run the included test file to verify all examples:

```bash
npm test
```

Or directly:

```bash
node test.js
```

## Examples

### Example 1
```javascript
const ranges = [[1000, 2000], [2500, 4000], [3900, 4100], [8000, 9000], [9050, 9500]];
const threshold = 200;
// Output: [[1000, 2000], [2500, 4100], [8000, 9500]]
```

### Example 2
```javascript
const ranges = [[0, 10], [15, 20], [25, 30]];
const threshold = 4;
// Output: [[0, 10], [15, 20], [25, 30]]
```

### Example 3
```javascript
const ranges = [[0, 10], [12, 15], [17, 25], [27, 35]];
const threshold = 3;
// Output: [[0, 35]]
```

## License

ISC
