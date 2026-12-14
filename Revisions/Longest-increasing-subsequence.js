/**
 * @param {number[]} nums
 * @return {number}
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n)
 */
var lengthOfLIS = function (nums) {
  let n = nums.length;

  // dp[i] represents the length of the Longest Increasing Subsequence
  // ending exactly at index i.
  // Every element itself forms an LIS of length 1.
  let dp = Array(n).fill(1);

  dp[0] = 1;

  // Stores the maximum LIS length found so far.
  let max = 1;

  // Consider each element as the potential ending element of an LIS.
  for (let i = 1; i < n; i++) {
    // Check all previous elements to find a smaller element
    // that can be included before nums[i].
    for (let j = 0; j < i; j++) {
      // A strictly increasing subsequence can be extended
      // only if the previous element is smaller than current.
      if (nums[j] < nums[i]) {
        // Extend the LIS ending at j by including nums[i].
        // Keep the maximum length among all possible previous elements.
        dp[i] = Math.max(dp[j] + 1, dp[i]);

        // Update the overall maximum LIS length.
        max = Math.max(dp[i], max);
      }
    }
  }

  return max;
};
