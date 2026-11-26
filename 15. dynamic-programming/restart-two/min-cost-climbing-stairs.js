var minCostClimbingStairs = function (cost) {
   const dp = [0, 0];
   const n = cost.length;
   for (i = 2; i <= n; i++) {
      dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]);
   }
   return dp[n];
};

var minCostClimbingStairs = function (cost) {
   const store = {};
   const climb = (n) => {
      if (n <= 1) return 0;
      if (store[n] == undefined) {
         store[n] = Math.min(
            climb(n - 1) + cost[n - 1],
            climb(n - 2) + cost[n - 2],
         );
      }
      return store[n];
   };
   return climb(cost.length);
};
