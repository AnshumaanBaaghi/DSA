import { buildTree } from "./helper/buildTree.js";

const traverse = (root, cond)=>{
    if(isNaN(root?.val) || root.val == null) return true;
    if(!isNaN(cond.gt) && root.val <= cond.gt) return false;
    if(!isNaN(cond.lt) && root.val >= cond.lt) return false;

    return traverse(root.left, {...cond, lt: root.val}) && traverse(root.right, {...cond, gt: root.val})


}
var isValidBST = function(root) {
    return traverse(root, {})
};


let root = [5,1,4,null,null,3,6]
let tree = buildTree(root)
console.log("isValidBST(tree)", isValidBST(tree))
