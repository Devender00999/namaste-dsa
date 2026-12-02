var countSubstrings = function (s) {
   let n = s.length;
   const dp = Array.from({ length: n }, () => Array(n).fill(null));
   let count = 0;
   for (let i = 0; i < n; i++) {
      dp[i][i] = true;
      count++;
      if (i < n - 1 && s[i] == s[i + 1]) {
         dp[i][i + 1] = true;
         count++;
      }
   }

   for (let len = 3; len <= n; len++) {
      for (let i = 0; i <= n - 1; i++) {
         let j = i + len - 1;
         if (s[i] == s[j] && dp[i + 1][j - 1]) {
            dp[i][j] = true;
            count++;
         }
      }
   }
   return count;
};
