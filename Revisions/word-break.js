/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
  let dp = {};

  let fn = (str) => {
    let res = false;

    // Base case: An empty string means all characters have been successfully segmented.
    if (str === "") return true;

    // If we have already calculated the result for this substring, return it.
    if (str in dp) return dp[str];

    // Try every possible prefix of the current string.
    for (let i = 0; i < str.length; i++) {
      let currStr = str.substring(0, i + 1);

      // Check if the current prefix exists in the dictionary.
      if (wordDict.includes(currStr)) {
        // If it is a valid word, recursively check whether the remaining
        // substring can also be segmented into valid dictionary words.
        let remStr = str.substring(i + 1);

        if (fn(remStr)) {
          res = true;
          break; // Found a valid segmentation, no need to check further.
        }
      }
    }

    // Memoize the result for the current substring to avoid repeated calculations.
    return (dp[str] = res);
  };

  return fn(s);
};

/*
Time Complexity: O(n^3 + n * m * L)
Space Complexity: O(n^2)

n = length of string s
m = number of words in wordDict
L = maximum word length

Explanation:
- There are O(n) possible starting positions / substring states.
- Each state checks up to O(n) prefixes.
- Creating substrings can take O(n) time.
- wordDict.includes() takes O(m * L) in the worst case.

Space:
- Memoization stores up to O(n) substring states, each potentially O(n) characters.
- Recursion stack takes O(n) space.
*/
