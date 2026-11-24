import { buildTree, TreeNode } from "./helper/buildTree.js";



var maxPathSum = function(root) {
    
};


const nums = [10, 9, 20, null, null, 15, 17, 20, 15]

const tree = buildTree(nums);

console.log('maxPathSum(tree)', JSON.stringify(maxPathSum(tree)))