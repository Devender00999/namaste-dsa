// T(n): 2^n
function fibonacci(n) {
   if (n <= 1) return n;
   const res = fibonacci(n - 1) + fibonacci(n - 2);
   return res;
}
console.log(fibonacci(1000));

const store = {};
function fibonacci(n) {
   if (n <= 1) return n;
   if (!store[n]) store[n] = fibonacci(n - 1) + fibonacci(n - 2);
   return store[n];
}
console.log(fibonacci(1000));

function fibonacci(n) {
   const dp = [0, 1];
   for (let i = 2; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
   }
   return dp[n];
}

console.log(fibonacci(1000));
