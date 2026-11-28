var rob = function (nums) {
   const store = {};
   function maxLoot(n) {
      if (n <= 0) return 0;
      if (store[n] == undefined) {
         let firstLoot = maxLoot(n - 1);
         let secondLoot = maxLoot(n - 2) + nums[n - 1];
         store[n] = Math.max(firstLoot, secondLoot);
      }
      return store[n];
   }
   return maxLoot(nums.length);
};

var rob = function (nums) {
   const dp = [nums[0], Math.max(nums[0], nums[1])];
   for (let i = 2; i < nums.length; i++) {
      dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);
   }
   return dp[nums.length - 1];
};
