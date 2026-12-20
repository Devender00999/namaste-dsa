var cloneGraph = function (root) {
   if (!root) return null;
   const visited = new Map();
   const q = [root];
   const clonedRoot = new Node(root.val);
   visited.set(root, clonedRoot);

   while (q.length) {
      const curr = q.shift();
      for (let n of curr.neighbors) {
         if (!visited.has(n)) {
            q.push(n);
            visited.set(n, new Node(n.val));
         }
         const cloneCurr = visited.get(curr);
         cloneCurr.neighbors.push(visited.get(n));
      }
   }
   return clonedRoot;
};
