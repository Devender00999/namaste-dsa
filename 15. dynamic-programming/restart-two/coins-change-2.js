/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 */
var change = function (amount, coins) {
   const n = coins.length;
   const dp = Array.from({ length: amount + 1 }, () =>
      Array(n).fill(undefined),
   );
   const fn = (remA, start) => {
      if (remA == 0) return 1;
      if (remA < 0) return 0;
      let ways = 0;
      if (dp[remA][start] != undefined) return dp[remA][start];
      for (let i = start; i < coins.length; i++) {
         ways += fn(remA - coins[i], i);
      }
      return (dp[remA][start] = ways);
   };

   return fn(amount, 0);
};
