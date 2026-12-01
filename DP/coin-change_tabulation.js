/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {
  let n = coins.length;

  // DP array:
  // dp[i] represents the minimum number of coins
  // required to make amount i.
  //
  // Initially, assume every amount is impossible (Infinity).
  let dp = new Array(amount + 1).fill(Infinity);

  // Base case:
  // To make amount 0, we need 0 coins.
  dp[0] = 0;

  // Calculate the minimum coins required for every amount
  // starting from 1 up to the target amount.
  for (let i = 1; i <= amount; i++) {
    // Try every available coin denomination.
    for (let j = 0; j < n; j++) {
      // Remaining amount after choosing the current coin.
      let rem = i - coins[j];

      // We can use this coin only if the remaining amount
      // is non-negative.
      if (rem >= 0) {
        // Choose the minimum between:
        // 1. Existing minimum coins required for amount i.
        // 2. One current coin + minimum coins for remaining amount.
        dp[i] = Math.min(dp[i], 1 + dp[rem]);
      }
    }
  }

  // If dp[amount] is still Infinity, no valid combination exists.
  // Otherwise, return the minimum number of coins required.
  return dp[amount] === Infinity ? -1 : dp[amount];
};
