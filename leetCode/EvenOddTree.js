
import { buildTree } from "./helper/buildTree.js";

const traverse = (root, level) =>{
    if(isNaN(root?.val) || root.val == null) return true;

    if(level%2==1 && root.val%2!=1) return false
    if(level%2==0 && root.val%2!=0) return false
    return traverse(root.left, level+1) && traverse(root.right, level+1)
}

var isEvenOddTree = function(root) {
    return traverse(root, 1)
};

const tree = buildTree([1,10,4,3,null,7,9,12,8,6,null,null,2])
console.log("isEvenOddTree(tree)", isEvenOddTree(tree));
