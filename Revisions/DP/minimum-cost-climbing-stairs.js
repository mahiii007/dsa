/**
 * @param {number[]} cost
 * @return {number}
 */

var minCostClimbingStairs = function (cost) {
  let dp = {};
  function solve(i) {
    if (i >= cost.length) {
      return 0;
    }
    if (dp[i] === undefined) {
      dp[i] = cost[i] + Math.min(solve(i + 1), solve(i + 2));
    }
    return dp[i];
  }
  return Math.min(solve(0), solve(1));
};
