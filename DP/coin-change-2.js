var change = function (amount, coins) {
  let n = coins.length;

  // dp[remS][start] stores the number of combinations to make remS
  // using coins from index start onwards.
  // -1 means this state has not been calculated yet.
  let dp = Array.from({ length: amount + 1 }, () => Array(n).fill(-1));

  let fn = (remS, start) => {
    // Successfully formed the target amount.
    if (remS === 0) return 1;

    // Current coin selection exceeded the remaining amount.
    if (remS < 0) return 0;

    // Return the previously calculated result for this state.
    if (dp[remS][start] != -1) return dp[remS][start];

    let combinations = 0;

    // Start from the current coin index to avoid counting
    // different orders of the same coin combination.
    // Reusing index i allows unlimited use of the same coin.
    for (let i = start; i < n; i++) {
      combinations += fn(remS - coins[i], i);
    }

    // Cache the number of combinations for this state.
    return (dp[remS][start] = combinations);
  };

  return fn(amount, 0);
};

// Time Complexity: O(amount * n^2)
// Space Complexity: O(amount * n)
// n = coins.length
