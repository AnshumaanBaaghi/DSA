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
 * @return {number[]}
 */

import { buildTree } from "./helper/buildTree.js";

const traverse = (root, list) =>{
    if(root == null) return;

    traverse(root.left, list);
    list.push(root.val);
    traverse(root.right, list)
    
}

var inorderTraversal = function (root) {
    let list = []
    traverse(root, list)
    return list
};


// const  arr = [1,2,3,4,5,null,8,null,null,6,7,9]
const  arr = [1,null,2,3]
const tree = buildTree(arr)
console.log(inorderTraversal(tree))