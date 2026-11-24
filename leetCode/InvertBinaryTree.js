/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
import { buildTree, TreeNode } from "./helper/buildTree.js";


const reverse = (root, newNode) => {
    if(root == null || root?.val == null) return
    if(root.left != null){
        let newRightNode = root.left?.val != null ? new TreeNode(root.left.val) : null;
        newNode.right = newRightNode;
        reverse(root.left, newNode.right)
    }
    if(root.right != null){
        let newLeftNode = root.right?.val != null ? new TreeNode(root.right.val) : null;
        newNode.left = newLeftNode;
        reverse(root.right, newNode.left)
    }
    return newNode
}


var invertTree = function(root) {
    if(isNaN(root?.val) || root?.val == null) return null
    let newNode = new TreeNode(root.val)
    return reverse(root,newNode)
}; 


const tree = buildTree([4,2,7,1,3,6,9])

console.log('invertTree(tree)', JSON.stringify(invertTree(tree)))