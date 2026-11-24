function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}

const buildTree = (arr) => {
  const queue = [];
  let root = null;

  for (let i = 0; i < arr.length; i++) {
    if (!root) {
      root = new TreeNode(arr[i]);
      queue.push(root);
    } else {
      if (arr[i] != null) {
        queue[0].left = new TreeNode(arr[i]);
        queue.push(queue[0].left);
      }
      i++;
      if (arr[i] != null) {
        queue[0].right = new TreeNode(arr[i]);
        queue.push(queue[0].right);
      }
      queue.shift();
    }
  }
  return root;
};

export { buildTree, TreeNode }