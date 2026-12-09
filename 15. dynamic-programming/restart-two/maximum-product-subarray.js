var maxProduct = function (nums) {
   let maxProductSoFar = nums[0];
   let minProductSoFar = nums[0];
   let maxProduct = nums[0];
   for (let i = 1; i < nums.length; i++) {
      const maxProductSoFarCopy = maxProductSoFar;
      maxProductSoFar = Math.max(
         nums[i],
         maxProductSoFar * nums[i],
         minProductSoFar * nums[i],
      );

      minProductSoFar = Math.min(
         nums[i],
         maxProductSoFarCopy * nums[i],
         minProductSoFar * nums[i],
      );

      maxProduct = Math.max(maxProductSoFar, maxProduct);
   }
   return maxProduct;
};
