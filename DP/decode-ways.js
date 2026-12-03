
/**
 * @param {string} s
 * @return {number}
 */
function numDecodings(s) {
  // Memoization object to store previously calculated results.
  // Key   -> Remaining substring
  // Value -> Number of ways to decode that substring
  const dp = {};

  // Recursive function to calculate the number of ways
  // to decode the given remaining substring.
  const fn = (remS) => {

    // Base case: An empty string means we have successfully
    // decoded the entire string in exactly one way.
    if (remS === "") return 1;

    // If the result for this substring is already calculated,
    // return it to avoid repeated recursive calls.
    if (remS in dp) return dp[remS];

    const n = remS.length;
    let ans = 0;

    // ----------------------------------
    // Option 1: Decode the last one digit
    // ----------------------------------

    // Extract the last character from the remaining string.
    const oneDigit = remS.substring(n - 1);

    // A single digit can be decoded only if it is not '0'.
    // '0' does not have any standalone alphabet mapping.
    if (oneDigit !== "0") {

      // Remove the last digit and recursively calculate
      // the number of ways to decode the remaining string.
      ans += fn(remS.substring(0, n - 1));
    }

    // ----------------------------------
    // Option 2: Decode the last two digits
    // ----------------------------------

    // We need at least two characters to form a two-digit number.
    if (n >= 2) {

      // Extract the last two characters.
      const twoDigit = remS.substring(n - 2);

      // Convert the two-digit string into a number.
      const val = Number(twoDigit);

      // A valid two-digit mapping must be between 10 and 26.
      // This represents letters J to Z.
      if (val >= 10 && val <= 26) {

        // Remove the last two digits and recursively calculate
        // the number of ways to decode the remaining string.
        ans += fn(remS.substring(0, n - 2));
      }
    }

    // Store the calculated result in the memoization object
    // so that the same substring is not processed again.
    dp[remS] = ans;

    // Return the total number of decoding possibilities.
    return ans;
  };

  // Start recursion with the complete input string.
  return fn(s);
}
