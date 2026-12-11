/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function (m, n) {
  // dp[x][y] stores the number of unique paths from (0,0) to (x,y)
  // -1 means this state has not been calculated yet
  let dp = Array.from({ length: m }, () => Array(n).fill(-1));

  let fn = (x, y) => {
    // Base case: only one way to reach the starting cell
    if (x === 0 && y === 0) return 1;

    // Out of bounds: invalid path
    if (x < 0 || y < 0) return 0;

    // If already calculated, reuse the result
    if (dp[x][y] !== -1) return dp[x][y];

    // To reach (x,y), we can come either:
    // 1. From the top     -> (x-1, y)
    // 2. From the left    -> (x, y-1)
    // Total paths = paths from top + paths from left
    return (dp[x][y] = fn(x - 1, y) + fn(x, y - 1));
  };

  // Destination is the bottom-right cell
  return fn(m - 1, n - 1);
};

// Time Complexity: O(m * n)
// Each cell is calculated only once due to memoization.

// Space Complexity: O(m * n)
// DP matrix takes O(m*n) space.
// Recursive call stack takes O(m+n) in the worst case.
