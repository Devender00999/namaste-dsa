var numDecodings = function (s) {
   const dp = {};
   const fn = (remS) => {
      const n = remS.length;
      if (remS == "") return 1;

      if (remS in dp) return dp[remS];
      const oneDigit = remS.substring(n - 1);
      const twoDigit = remS.substring(n - 2);
      let ans = 0;
      if (oneDigit != 0) {
         ans += fn(remS.substring(0, n - 1));
      }

      if (twoDigit >= 10 && twoDigit <= 26) {
         ans += fn(remS.substring(0, n - 2));
      }
      dp[remS] = ans;
      return dp[remS];
   };

   return fn(s);
};
