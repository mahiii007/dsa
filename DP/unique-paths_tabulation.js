/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function (m, n) {
  // dp[i][j] stores the number of unique paths to reach cell (i,j)
  let dp = Array.from({ length: m }, () => Array(n).fill(-1));

  // First row: only one way to reach any cell (move right)
  for (let i = 0; i < n; i++) {
    dp[0][i] = 1;
  }

  // First column: only one way to reach any cell (move down)
  for (let i = 0; i < m; i++) {
    dp[i][0] = 1;
  }

  // Calculate paths for remaining cells using previously computed states
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      // Reach current cell either from top or from left
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    }
  }

  // Return paths to reach the bottom-right destination
  return dp[m - 1][n - 1];
};

// Time Complexity: O(m * n)
// We visit every cell once.

// Space Complexity: O(m * n)
// The 2D DP matrix stores results for all cells.
