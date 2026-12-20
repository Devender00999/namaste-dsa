var cloneGraph = function (root) {
   if (!root) return null;
   const visited = new Map();
   const stack = [root];
   const clonedRoot = new Node(root.val);
   visited.set(root, clonedRoot);

   while (stack.length) {
      const curr = stack.pop();
      for (let n of curr.neighbors) {
         if (!visited.has(n)) {
            stack.push(n);
            visited.set(n, new Node(n.val));
         }
         const cloneCurr = visited.get(curr);
         cloneCurr.neighbors.push(visited.get(n));
      }
   }
   return clonedRoot;
};
