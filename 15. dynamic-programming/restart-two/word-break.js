/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
   const dp = {};
   const fn = (remS) => {
      if (remS in dp) return dp[remS];
      if (remS === "") return true;
      let res = false;
      for (let i = 0; i < remS.length; i++) {
         let subStr = remS.substring(0, i + 1);
         if (wordDict.includes(subStr) && fn(remS.substring(i + 1))) {
            res = true;
         }
      }
      dp[remS] = res;
      return dp[remS];
   };

   return fn(s);
};
