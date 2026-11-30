/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {
  // DP object to store the minimum number of coins
  // required for each remaining amount.
  // Memoization avoids recalculating the same subproblems.
  let dp = {};

  function fn(remAmount) {
    // Base case:
    // If remaining amount becomes 0, no more coins are needed.
    if (remAmount === 0) {
      return 0;
    }

    // Base case:
    // If remaining amount becomes negative,
    // this combination is invalid.
    if (remAmount < 0) {
      return -1;
    }

    // If the result is already calculated,
    // return it instead of solving the same subproblem again.
    if (remAmount in dp) {
      return dp[remAmount];
    }

    // Initially assume that no valid combination exists.
    // Infinity helps us find the minimum number of coins.
    let minCoins = Infinity;

    // Try every available coin denomination.
    for (let i = 0; i < coins.length; i++) {
      // Pick the current coin and solve for the remaining amount.
      let res = fn(remAmount - coins[i]);

      // If the remaining amount can be formed,
      // include the current coin (+1) and update minimum.
      if (res !== -1) {
        minCoins = Math.min(minCoins, 1 + res);
      }
    }

    // If minCoins is still Infinity, no valid combination exists.
    // Otherwise, store the minimum number of coins in DP.
    dp[remAmount] = minCoins === Infinity ? -1 : minCoins;

    // Return the cached minimum coin count for this amount.
    return dp[remAmount];
  }

  // Start solving from the original amount.
  return fn(amount);
};
