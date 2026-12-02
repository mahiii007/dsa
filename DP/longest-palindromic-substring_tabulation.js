/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
  let n = s.length;
  let ans = [0, 0];

  // dp[i][j] = true means substring from index i to j is a palindrome
  let dp = Array.from({ length: n }, () => Array(n).fill(null));

  // Base case - 1 & 2 letter strings

  // 1. Every single character is a palindrome
  for (let i = 0; i < n; i++) {
    dp[i][i] = true;

    // 2. Check for palindrome of length 2
    if (i < n - 1 && s[i] === s[i + 1]) {
      dp[i][i + 1] = true;

      // Update longest palindrome found so far
      ans = [i, i + 1];
    }
  }

  // Build palindromes of length 3 to n
  for (let len = 3; len <= n; len++) {
    // Try every possible starting index for current length
    for (let i = 0; i <= n - len; i++) {
      let j = i + len - 1;

      // A substring is palindrome if:
      // 1. First and last characters are equal
      // 2. Inner substring is also a palindrome
      if (s[j] === s[i] && dp[i + 1][j - 1]) {
        dp[i][j] = true;

        // Update the longest palindrome boundaries
        ans = [i, j];
      }
    }
  }

  // Extract the longest palindromic substring
  return s.substring(ans[0], ans[1] + 1);
};
