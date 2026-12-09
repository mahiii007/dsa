var canPartition = function (arr) {
  // Calculate the total sum of all elements
  let sum = arr.reduce((acc, curr) => acc + curr, 0);

  // If total sum is odd, it cannot be divided into two equal subsets
  if (sum % 2) return false;

  // We only need to find one subset whose sum is exactly half
  sum = sum / 2;

  // dp[remS][start] stores whether we can form remS
  // using elements from index start onwards
  let dp = Array.from({ length: sum + 1 }, () =>
    Array(arr.length).fill(undefined),
  );

  // remS = remaining sum we need to achieve
  // start = index from which we can select elements
  let fn = (remS, start) => {
    // If remaining sum becomes zero, we found a valid subset
    if (remS == 0) return true;

    // If remaining sum becomes negative, this path is invalid
    if (remS < 0) return false;

    // If this state was already calculated, reuse the result
    // This avoids recalculating the same subproblem
    if (dp[remS][start] != undefined) {
      return dp[remS][start];
    }

    // Try selecting each element starting from index start
    for (let i = start; i < arr.length; i++) {
      // Include arr[i] in the current subset
      // Then search for the remaining required sum
      // Start from i + 1 to avoid reusing the same element
      if (fn(remS - arr[i], i + 1)) {
        // If any combination works, cache and return true
        return (dp[remS][start] = true);
      }
    }

    // No combination from this state can form the target sum
    // Cache the result to avoid repeating this search
    return (dp[remS][start] = false);
  };

  // Check whether any subset can form half of the total sum
  // The remaining elements will automatically form the other half
  return fn(sum, 0);
};
