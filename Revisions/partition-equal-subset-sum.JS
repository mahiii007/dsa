/**
 * @param {number[]} nums
 * @return {boolean}
 *
 * Time Complexity: O(n * sum)
 * Space Complexity: O(n * sum)
 */
var canPartition = function (nums) {
  // Calculate the total sum of all elements.
  let sum = nums.reduce((a, b) => a + b, 0);

  // If the total sum is odd, it cannot be divided into two equal subsets.
  if (sum % 2 !== 0) return false;

  // We only need to find one subset whose sum equals half of the total.
  // The remaining elements will automatically form the other equal subset.
  let halfSum = sum / 2;

  // dp[remSum][start] stores whether we can form remSum
  // using elements starting from index start onwards.
  // -1 means the state has not been calculated yet.
  let dp = Array.from({ length: halfSum + 1 }, () =>
    Array(nums.length).fill(-1),
  );

  let fn = (remSum, start) => {
    // If the remaining sum becomes negative, we have exceeded the target.
    if (remSum < 0) return false;

    // If the remaining sum becomes zero, we have successfully
    // found a subset whose sum equals halfSum.
    if (remSum === 0) return true;

    // Return the previously calculated result for this state.
    if (dp[remSum][start] !== -1) return dp[remSum][start];

    // Try selecting each element from the current starting index.
    for (let i = start; i < nums.length; i++) {
      // Include nums[i] in the subset and recursively find
      // whether the remaining sum can be achieved.
      // Pass i + 1 to ensure the same element is not reused.
      if (fn(remSum - nums[i], i + 1)) {
        // If a valid subset is found, memoize and return true.
        return (dp[remSum][start] = true);
      }
    }

    // None of the possible choices can achieve the remaining sum.
    // Memoize the failure so this state is not recalculated.
    return (dp[remSum][start] = false);
  };

  // Start searching for a subset with halfSum using all elements.
  return fn(halfSum, 0);
};
