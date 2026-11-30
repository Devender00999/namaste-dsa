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
