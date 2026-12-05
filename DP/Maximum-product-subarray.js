
/**
 * @param {number[]} arr
 * @return {number}
 */
var maxProduct = function(arr) {

  // Handle edge case: empty or invalid input.
  if (!arr || arr.length === 0) return 0;

  // Maximum product of a subarray ending at the current index.
  let maxProdSoFar = arr[0];

  // Minimum product of a subarray ending at the current index.
  // We track this because multiplying a negative number
  // by another negative number can produce a large positive product.
  let minProdSoFar = arr[0];

  // Stores the maximum product found across all subarrays.
  let totalMax = arr[0];

  // Start from the second element since the first element
  // is already used to initialize our variables.
  for (let i = 1; i < arr.length; i++) {

    const current = arr[i];

    // Store the previous maximum product before updating it.
    // We need this because both max and min calculations
    // must use values from the previous iteration.
    const prevMax = maxProdSoFar;

    // Calculate the maximum product of a subarray ending
    // at the current index.
    //
    // Three possibilities:
    // 1. Start a new subarray with the current element.
    // 2. Extend the previous maximum product subarray.
    // 3. Extend the previous minimum product subarray.
    //    This is important because a negative * negative = positive.
    maxProdSoFar = Math.max(
      current,
      prevMax * current,
      minProdSoFar * current
    );

    // Calculate the minimum product of a subarray ending
    // at the current index.
    //
    // We also track the minimum because it can become
    // the maximum when multiplied by a negative number.
    minProdSoFar = Math.min(
      current,
      prevMax * current,
      minProdSoFar * current
    );

    // Update the overall maximum product found so far.
    totalMax = Math.max(totalMax, maxProdSoFar);
  }

  // Return the maximum product of any contiguous subarray.
  return totalMax;
};
