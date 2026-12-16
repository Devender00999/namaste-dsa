var uniquePaths = function (m, n) {
   const dp = Array.from({ length: m }, () => Array(n).fill(-1));
   for (let i = 0; i < m; i++) {
      dp[i][0] = 1;
   }
   for (let i = 0; i < n; i++) {
      dp[0][i] = 1;
   }
   for (let i = 1; i < m; i++) {
      let str = "";
      for (let j = 1; j < n; j++) {
         dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
      }
   }
   return dp[m - 1][n - 1];
};

var uniquePaths = function (m, n) {
   const dp = Array.from({ length: m }, () => Array(n).fill(-1));

   const fn = (x, y) => {
      if (x < 0 || y < 0) return 0;
      if (x == 0 && y == 0) return 1;

      if (dp[x][y] != -1) return dp[x][y];

      const leftPaths = fn(x - 1, y);
      const upPaths = fn(x, y - 1);
      return (dp[x][y] = leftPaths + upPaths);
   };
   return fn(m - 1, n - 1);
};
