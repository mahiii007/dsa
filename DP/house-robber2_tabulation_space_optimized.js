/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  let n = nums.length;

  // Edge case:
  // If there is only one house, rob that house.
  if (n === 1) {
    return nums[0];
  }

  // Helper function to solve the normal House Robber problem
  // for a given range of houses (start to end).
  function robHelper(start, end) {
    // p1 = Maximum money robbed up to the previous house.
    // p2 = Maximum money robbed up to the house before previous.
    let p1 = (p2 = 0);

    // Iterate through the selected range of houses.
    for (let i = start; i <= end; i++) {
      // Two choices:
      // 1. Rob current house -> nums[i] + p2.
      // 2. Skip current house -> p1.
      //
      // Choose the option that gives maximum money.
      let curr = Math.max(nums[i] + p2, p1);

      // Move DP states forward:
      // Previous result becomes the result before previous.
      p2 = p1;

      // Current result becomes the previous result for next iteration.
      p1 = curr;
    }

    // Return maximum money robbed within this range.
    return p1;
  }

  // Since first and last houses are adjacent,
  // we have two possible scenarios:
  //
  // Scenario 1: Rob houses from index 0 to n-2.
  //             Exclude the last house.
  //
  // Scenario 2: Rob houses from index 1 to n-1.
  //             Exclude the first house.
  //
  // Solve both scenarios and return the maximum result.
  return Math.max(robHelper(0, n - 2), robHelper(1, n - 1));
};
