var coinChange = function (coins, amount) {
   const store = {};
   const change = (n) => {
      if (n == 0) return 0;
      if (n < 0) return -1;
      if (store[n] != undefined) return store[n];
      let minCoins = Infinity;
      for (let i = 0; i < coins.length; i++) {
         const res = change(n - coins[i]);
         if (res != -1) {
            minCoins = Math.min(minCoins, 1 + res);
         }
      }
      store[n] = minCoins === Infinity ? -1 : minCoins;
      return store[n];
   };
   return change(amount);
};

var coinChange = function (coins, amount) {
   const n = coins.length;
   const dp = new Array(amount + 1).fill(Infinity);
   dp[0] = 0;

   for (let i = 1; i <= amount; i++) {
      for (let j = 0; j < coins.length; j++) {
         const idx = i - coins[j];
         if (idx >= 0) {
            dp[i] = Math.min(dp[i], 1 + dp[idx]);
         }
      }
   }
   return dp[amount] == Infinity ? -1 : dp[amount];
};
