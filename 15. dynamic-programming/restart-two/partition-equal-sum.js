/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
   let totalSum = 0;
   for (let i = 0; i < nums.length; i++) {
      totalSum += nums[i];
   }
   if (totalSum % 2) return false;

   totalSum = totalSum / 2;
   const dp = Array.from({ length: totalSum + 1 }, () =>
      Array(nums.length).fill(undefined),
   );
   let fn = (remS, start) => {
      if (remS == 0) return true;
      if (remS < 0) return false;

      if (dp[remS][start] != undefined) return dp[remS][start];
      for (let i = start; i < nums.length; i++) {
         let res = fn(remS - nums[i], i + 1);
         if (res) return (dp[remS][start] = true);
      }

      return (dp[remS][start] = false);
   };
   return fn(totalSum, 0);
};
