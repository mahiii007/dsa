
/**
 * @param {number[]} arr
 * @return {number}
 */
var maxProduct = function(arr) {

    // Get the length of the input array.
    const n = arr.length;

    // Product calculated from left to right (prefix product).
    let ltrProd = 1;

    // Product calculated from right to left (suffix product).
    let rtlProd = 1;

    // Stores the maximum product found so far.
    // Initialize with -Infinity to handle arrays containing
    // only negative numbers.
    let finalMax = -Infinity;

    // Traverse the array simultaneously from both directions.
    for (let i = 0; i < n; i++) {

        // Calculate the cumulative product from left to right.
        ltrProd = ltrProd * arr[i];

        // Calculate the cumulative product from right to left.
        rtlProd = rtlProd * arr[n - i - 1];

        // Update the maximum product using both prefix
        // and suffix products.
        finalMax = Math.max(finalMax, ltrProd, rtlProd);

        // If the prefix product becomes zero, reset it to 1.
        // This allows the next iteration to start a new subarray
        // after the zero.
        if (ltrProd === 0) ltrProd = 1;

        // If the suffix product becomes zero, reset it to 1.
        // This allows the reverse traversal to start a new
        // subarray before the zero.
        if (rtlProd === 0) rtlProd = 1;
    }

    // Return the maximum product of any contiguous subarray.
    return finalMax;
};
