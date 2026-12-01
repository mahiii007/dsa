/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function (s) {
  let n = s.length;
  let ans = 0;

  // 2D DP table:
  // dp[i][j] = true if substring s[i...j] is a palindrome.
  // Initially, all values are null (not calculated).
  let dp = Array.from({ length: n }, () => Array(n).fill(null));

  // Base cases - palindromes of length 1 and length 2.
  for (let i = 0; i < n; i++) {
    // Every single character is a palindrome.
    dp[i][i] = true;
    ++ans;

    // A two-character substring is a palindrome
    // if both characters are equal.
    if (i < n - 1 && s[i] === s[i + 1]) {
      dp[i][i + 1] = true;
      ++ans;
    }
  }

  // Check palindromic substrings of length 3 and greater.
  for (let len = 3; len <= n; len++) {
    // i represents the starting index of the substring.
    // Ensure the ending index does not exceed the string length.
    for (let i = 0; i <= n - len; i++) {
      // j represents the ending index of the substring.
      let j = i + len - 1;

      // A substring is a palindrome if:
      // 1. First and last characters are equal.
      // 2. The inner substring is also a palindrome.
      if (s[j] === s[i] && dp[i + 1][j - 1]) {
        // Mark the current substring as a palindrome.
        dp[i][j] = true;

        // Increment the total palindrome count.
        ++ans;
      }
    }
  }

  // Return the total number of palindromic substrings.
  return ans;
};
