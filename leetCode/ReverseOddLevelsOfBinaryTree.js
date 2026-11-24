//complete nhi h

import { buildTree, TreeNode } from "./helper/buildTree.js";

const reverseOdd = (root, newTree, level) => {
  if (root?.val == null) return;

  if (level % 2 == 1) {
    let leftNode =
      root.left == null || root.left.val == null
        ? null
        : new TreeNode(root.left.val);
    let rightNode =
      root.right == null || root.right.val == null
        ? null
        : new TreeNode(root.right.val);
    newTree.right = leftNode;
    newTree.left = rightNode;
    if (root.left != null) {
      reverseOdd(root.left, newTree.left, level + 1);
    }
    if (root.right != null) {
      reverseOdd(root.right, newTree.right, level + 1);
    }
  } else {
    let leftNode =
      root.left == null || root.left.val == null
        ? null
        : new TreeNode(root.left.val);
    let rightNode =
      root.right == null || root.right.val == null
        ? null
        : new TreeNode(root.right.val);
    newTree.right = rightNode;
    newTree.left = leftNode;
    if (root.left != null) {
      reverseOdd(root.left, newTree.right, level + 1);
    }
    if (root.right != null) {
      reverseOdd(root.right, newTree.left, level + 1);
    }
  }

  return newTree;
};

var reverseOddLevels_old = function (root) {
  if (isNaN(root?.val) || root?.val == null) return null;
  const newTree = new TreeNode(root.val);
  let level = 1;
  return reverseOdd(root, newTree, level);
};

const reverseOdd1 = (root, level, levelObj) => {
  if (root?.val == null) return;

  let leftVal = !isNaN(root.left?.val) ? root.left?.val : null;
  let rightVal = !isNaN(root.right?.val) ? root.right?.val : null;
  if(!Array.isArray(levelObj[level])){
    levelObj[level] = []
  }
  levelObj[level].push(leftVal, rightVal);
  

  reverseOdd1(root.left, level + 1, levelObj);
  reverseOdd1(root.right, level + 1, levelObj);
};

var reverseOddLevels = function (root) {
  if (isNaN(root?.val) || root?.val == null) return null;
  let level = 1;
  let levelObj = {};
  const array = [root.val]
  reverseOdd1(root, level, levelObj);
  let level2 = 1;
  console.log("levelObj", levelObj);
  for(let key in levelObj){
    let val = levelObj[key];
    if(level2%2 == 1){
      for(let i = val.length-1;i>=0;i--){
        array.push(val[i])
      }
    }else{
         for(let i = 0;i<val.length;i++){
        array.push(val[i])
      }
    }
    level2++;
  }
  return buildTree(array)
};

const tree = buildTree([0,1,2,0,0,0,0,1,1,1,1,2,2,2,2]);

console.log("reverseOddLevels(tree)", JSON.stringify(reverseOddLevels(tree)));
