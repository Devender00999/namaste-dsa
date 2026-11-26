const store = {};
function climbingStairs(n) {
   if (n <= 2) return n;
   if (!store[n]) {
      store[n] = climbingStairs(n - 1) + climbingStairs(n - 2);
   }
   return store[n];
}

/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
   const dp = [0, 1, 2];
   for (let i = 3; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
   }
   return dp[n];
};
