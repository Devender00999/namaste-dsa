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

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
   let n = nums.length;
   let lProd = (rProd = 1);
   let max = -Infinity;
   for (let i = 0; i < n; i++) {
      lProd *= nums[i];
      max = Math.max(lProd, max);
      if (lProd == 0) {
         lProd = 1;
      }
   }

   for (let i = n - 1; i >= 0; i--) {
      rProd *= nums[i];
      max = Math.max(rProd, max);
      if (rProd == 0) {
         rProd = 1;
      }
   }

   return max;
};
