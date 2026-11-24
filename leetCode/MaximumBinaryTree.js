import { TreeNode } from "./helper/buildTree.js";


const addNode = (nums, start, end) =>{
  let max = {}
  for(let i = start; i<=end;i++){
    if(nums[i]>(max.val || -1)){
      max = {val:nums[i], index:i}
    }
  }
  let node = new TreeNode(max.val)
  if(max.index-1>=start){
      node.left = addNode(nums, start, max.index-1)
    }
    if(max.index+1<=end){
      node.right = addNode(nums, max.index+1, end)
    }
  return node
}

var constructMaximumBinaryTree = function(nums) {
    if(!nums.length) return null
    let max = nums.reduce((acc,el, i) =>{
      if(el>(acc.val || -1)){
        acc = {val:el, index:i}
      }
      return acc
    }, {});

    let head = new TreeNode(max.val)
    if(max.index-1>=0){
      head.left = addNode(nums, 0, max.index-1)
    }
    if(max.index+1<nums.length){
      head.right = addNode(nums, max.index+1, nums.length-1)
    }
    return head
};

const nums = [3,2,1,6,0,5]

console.log("constructMaximumBinaryTree(tree)", JSON.stringify(constructMaximumBinaryTree(nums)))
