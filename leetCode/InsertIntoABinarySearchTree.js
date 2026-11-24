import { buildTree, TreeNode } from "./helper/buildTree.js";

var insertIntoBST = function(root, val) {
    if(isNaN(root?.val) || root.val == null) return;
    if(root.val < val){
        if(isNaN(root.right?.val) || root.right?.val == null){
            let node = new TreeNode(val)
            root.right = node;
            return root
        }
        insertIntoBST(root.right, val)
    }else{
        if(isNaN(root.left?.val) || root.left?.val == null){
            let node = new TreeNode(val)
            root.left = node;
            return root
        }
        insertIntoBST(root.left, val)
    }
    return root
};

let root = [4,2,7,1,3], val = 5
const tree = buildTree(root)
console.log("insertIntoBST(tree, val)", JSON.stringify(insertIntoBST(tree, val)))

