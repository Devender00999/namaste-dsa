/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
   let n = s.length;
   const dp = Array.from({ length: n }, () => Array(n).fill(null));
   let ans = [0, 0];
   for (let i = 0; i < n; i++) {
      dp[i][i] = true;
      if (i < n - 1 && s[i] == s[i + 1]) {
         dp[i][i + 1] = true;
         ans = [i, i + 1];
      }
   }

   for (let len = 3; len <= n; len++) {
      for (let i = 0; i <= n - 1; i++) {
         let j = i + len - 1;
         if (s[i] == s[j] && dp[i + 1][j - 1]) {
            dp[i][j] = true;
            ans = [i, j];
         }
      }
   }
   return s.substring(ans[0], ans[1] + 1);
};

var longestPalindrome = function (s) {
   let n = s.length;
   const dp = Array.from({ length: n }, () => Array(n).fill(null));
   let longestPalindrome = "";
   for (let i = 0; i < n; i++) {
      dp[i][i] = true;
      console.log(s.slice(i, i + 1));
      if (i - i + 1 > longestPalindrome.length) {
         longestPalindrome = s.slice(i, i + 1);
      }
      if (i < n - 1 && s[i] == s[i + 1]) {
         dp[i][i + 1] = true;
         if (i + 1 - i + 1 > longestPalindrome.length) {
            longestPalindrome = s.slice(i, i + 2);
         }
      }
   }

   for (let len = 3; len <= n; len++) {
      for (let i = 0; i <= n - 1; i++) {
         let j = i + len - 1;
         if (s[i] == s[j] && dp[i + 1][j - 1]) {
            dp[i][j] = true;
            if (j - i + 1 > longestPalindrome?.length) {
               longestPalindrome = s.slice(i, j + 1);
            }
         }
      }
   }
   return longestPalindrome;
};
