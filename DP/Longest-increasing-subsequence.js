
/**
 * @param {number[]} arr
 * @return {number}
 */
var lengthOfLIS = function(arr) {

    // Get the length of the input array.
    let n = arr.length;

    // DP array where dp[i] represents the length of the
    // longest increasing subsequence ending at index i.
    //
    // Initialize every position with 1 because every element
    // itself forms an increasing subsequence of length 1.
    let dp = Array(n).fill(1);

    // Initially, the LIS length is 1 (a single element).
    dp[0] = 1;
    let lisLength = 1;

    // Traverse each element starting from index 1.
    for (let i = 1; i < n; i++) {

        // Check all previous elements before the current index.
        for (let j = 0; j < i; j++) {

            // If the previous element is smaller than the current
            // element, we can extend the increasing subsequence
            // ending at index j by including arr[i].
            if (arr[j] < arr[i]) {

                // Update dp[i] with the maximum possible LIS length.
                //
                // dp[j] + 1 means:
                // Previous LIS length + current element.
                dp[i] = Math.max(dp[i], dp[j] + 1);

                // Update the overall maximum LIS length.
                lisLength = Math.max(lisLength, dp[i]);
            }
        }
    }

    // Return the length of the longest increasing subsequence.
    return lisLength;
};
