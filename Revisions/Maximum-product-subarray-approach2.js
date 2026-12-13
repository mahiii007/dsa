/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let n = nums.length;

  // Maintain product from left to right and right to left
  let rtlProd = (ltrProd = 1);

  // Handles cases where all elements are negative or zero
  let finalMax = -Infinity;

  for (let i = 0; i < n; i++) {
    // Prefix product: product of elements from the left
    ltrProd = ltrProd * nums[i];

    // Suffix product: product of elements from the right
    rtlProd = rtlProd * nums[n - i - 1];

    // A negative number can become positive when multiplied
    // by another negative number, so check both directions
    finalMax = Math.max(finalMax, ltrProd, rtlProd);

    // Zero breaks the current product subarray.
    // Reset to 1 to start a new product from the next element.
    if (ltrProd === 0) ltrProd = 1;
    if (rtlProd === 0) rtlProd = 1;
  }

  return finalMax;
};

// Time Complexity: O(n) - Single traversal of the array
// Space Complexity: O(1) - Only a few variables are used
