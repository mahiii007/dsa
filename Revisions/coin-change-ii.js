/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 *
 * Time Complexity: O(amount * n)
 * Space Complexity: O(amount * n)
 */
var change = function (amount, coins) {
  let n = coins.length;

  // dp[rem][start] stores the number of ways to form the remaining amount
  // using coins starting from index start onwards.
  // -1 means this state has not been calculated yet.
  let dp = Array.from({ length: amount + 1 }, () => Array(n).fill(-1));

  let fn = (rem, start) => {
    // If the remaining amount becomes zero,
    // we have found one valid combination.
    if (rem === 0) return 1;

    // If the remaining amount becomes negative,
    // this combination is invalid.
    if (rem < 0) return 0;

    // Return the previously calculated number of combinations.
    if (dp[rem][start] !== -1) return dp[rem][start];

    // Stores the total number of valid combinations for this state.
    let res = 0;

    // Try every coin from the current starting index onwards.
    for (let i = start; i < n; i++) {
      // Pick the current coin and reduce the remaining amount.
      // Pass i again because the same coin can be used unlimited times.
      // Starting from i also avoids counting different orders
      // of the same combination as separate ways.
      res = res + fn(rem - coins[i], i);
    }

    // Memoize the total number of combinations for this state.
    return (dp[rem][start] = res);
  };

  // Start with the full amount and allow all coins to be considered.
  return fn(amount, 0);
};
