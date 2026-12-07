
/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function(s, wordDict) {

    // Memoization object to store previously calculated results.
    // Key   -> Remaining substring
    // Value -> Whether the substring can be segmented into
    //          valid dictionary words.
    let dp = {};

    // Recursive function to check whether the remaining
    // string can be segmented using words from wordDict.
    let fn = (remS) => {

        // Base case: If the remaining string is empty,
        // it means the entire string was successfully segmented.
        return remS === "" ? true : processRemainingString(remS);
    };

    // Process the remaining substring.
    function processRemainingString(remS) {

        // If this substring was already processed,
        // return its cached result to avoid repeated calculations.
        if (remS in dp) return dp[remS];

        // Initially assume that the substring cannot be segmented.
        let res = false;

        // Try every possible prefix of the remaining string.
        for (let i = 0; i < remS.length; i++) {

            // Extract a prefix starting from index 0
            // up to the current index (inclusive).
            let substr = remS.substring(0, i + 1);

            // Check whether the extracted prefix exists in the dictionary.
            if (wordDict.includes(substr)) {

                // If the prefix is valid, recursively check
                // whether the remaining suffix can also be segmented.
                if (fn(remS.substring(i + 1))) {

                    // Both prefix and suffix are valid,
                    // so the entire remaining string can be segmented.
                    res = true;

                    // No need to check further prefixes.
                    break;
                }
            }
        }

        // Store the result in the memoization object
        // and return it.
        return dp[remS] = res;
    }

    // Start recursion with the complete input string.
    return fn(s);
};
