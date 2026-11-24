import { TreeNode, buildTree } from "./helper/buildTree.js";


const traverse2 = (root, grandparent, parent, mustKeep, sibling)=>{
    if(isNaN(root?.val) || root.val == null) return 0
    
    if(mustKeep){
      
    }else if(!grandparent && !parent){
      // either we habe to keep the camera here or one of an child if any
      if(root.left?.val != 0 && root.right?.val != 0){
        root.val = '📸'
        return root
      }else if(root.left?.val != 0){
        traverse(root.right, parent, true, true, false)
      }else if(root.right?.val != 0){
        traverse(root.left, parent, true, true, false)
      }else{
        let a= traverse(root.left, parent, true, true, false) + traverse(root.right, parent, false, false, true)
        let b= traverse(root.left, parent, false, false, true) + traverse(root.right, parent, true, true, false)
      }
    }else if(!grandparent){
      let a= traverse(root.left, parent, false, false, false) + traverse(root.right, parent, false, false, false)
      let b= traverse(root.left, parent, false, false, false) + traverse(root.right, parent, false, false, false)
      root.val = '📸'
      let c= traverse(root.left, parent, true, false, false) + traverse(root.right, parent, true, false, false)
      let d= traverse(root.left, parent, true, false, false) + traverse(root.right, parent, true, false, false)
    }else if(!parent){
      if(root.left?.val != 0 && root.right?.val != 0){
        root.val = '📸'
        return root
      }else if(root.left?.val != 0){
        let a = traverse(root.right, parent, false, true, false)
        root.val = '📸'
        let b = traverse(root.right, parent, true, false, false)
      }else if(root.right?.val != 0){
        let a = traverse(root.left, parent, false, true, false)
        root.val = '📸'
        let b = traverse(root.left, parent, true, false, false)
      }else{
        let a= traverse(root.left, parent, false, true, false) + traverse(root.right, parent, false, true, false)
        root.val = '📸'
        let c= traverse(root.left, parent, true, false, false) + traverse(root.right, parent, true, false, false)
      }
    }else{
      let a= traverse(root.left, parent, false, false, false) + traverse(root.right, parent, false, false, false)
      let b= traverse(root.left, parent, false, false, false) + traverse(root.right, parent, false, false, false)
      root.val = '📸'
      let c= traverse(root.left, parent, true, false, false) + traverse(root.right, parent, true, false, false)
      let d= traverse(root.left, parent, true, false, false) + traverse(root.right, parent, true, false, false)
    }
}

const traverse_TLE = (root, grandparent, parent, sibling, mustAdd) => {
  if(isNaN(root?.val) && root.val == null) return 0;
  let min = Infinity;

  const isParentExist = parent != null
  const isParentHasHome = isParentExist && (parent === true || grandparent === true || sibling === true)

  if((isParentExist && !isParentHasHome) || mustAdd){
    // root.val = '📸'
    if(!isNaN(root.left?.val) && root.left?.val != null && !isNaN(root.right?.val) && root.right?.val != null){
     let a = traverse(root.left, parent, true, false, false) + traverse(root.right, parent, true, false, false) + 1
    //  let b = traverse(root.right, parent, true, false, false) + traverse(root.left, parent, true, false, false) + 1
     min = Math.min(min, a)
    }else if(!isNaN(root.left?.val) && root.left?.val != null){
      let val = traverse(root.left, parent, true, false, false) + 1
      min = Math.min(min, val)
    }else if(!isNaN(root.right?.val) && root.right?.val != null){
      let val = traverse(root.right, parent, true, false, false) + 1
      min = Math.min(min, val)
    }else{
      return Math.min(min, 1)
    }
  }else{
    if(!isNaN(root.left?.val) && root.left?.val != null && !isNaN(root.right?.val) && root.right?.val != null){
     let a = traverse(root.left, parent, false, true, false) + traverse(root.right, parent, false, false, true)
     let b = traverse(root.right, parent, false, true, false) + traverse(root.left, parent, false, false, true)
     min = Math.min(min, a, b)
    //  let tempVal = root.val;
    //  root.val = '📸'
     let c = traverse(root.left, parent, true, true, false) + traverse(root.right, parent, true, false, false) + 1
     let d = traverse(root.right, parent, true, true, false) + traverse(root.left, parent, true, false, false) + 1
    //  root.val = tempVal
     min = Math.min(min, c, d)
    }else if(!isNaN(root.left?.val) && root.left?.val != null){
      let a = traverse(root.left, parent, false, false, false)
      min = Math.min(min, a)
      // let tempVal = root.val;
      // root.val = '📸'
      let b = traverse(root.left, parent, true, false, false) + 1
      min = Math.min(min, b)
      // root.val = tempVal
    }else if(!isNaN(root.right?.val) && root.right?.val != null){
      let a = traverse(root.right, parent, false, false, false)
      min = Math.min(min, a)
      // let tempVal = root.val;
      // root.val = '📸'
      let b = traverse(root.right, parent, true, false, false) + 1
      min = Math.min(min, b)
      // root.val = tempVal
    }else{
      //  have no children check for its home
      if(!parent){
        // let tempVal = root.val;
        // root.val = '📸'
        return Math.min(min, 1)
      }
      return Math.min(min, 0)
    }
  }
  return min
}

var minCameraCover_TLE = function(root) {
    if(isNaN(root?.val) || root.val == null) return 0;

    return traverse(root, null, null, null, false)
};
// const nums = [1,2,3,4,5,null,6,7,null,null,8,9,10,null,null,11,12]
const nums = [0,0,0,0,0,0,0,0,0,0,null,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,null,0,0,0,null,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,null,null,0,0,0,0,0,0,0,0,null,null,0,null,0,0,0,0,0,0,0,0,0,0,0,0,null,null,0,null,0,0,null,0,null,0,0,0,0,0,null,null,null,null,0,0,0,0,null,null,0,0,0,0,0,0,null,null,null,null,0,null,null,0,null,null,null,null,0,0,0,0,0,null,0,0,null,null,0,0,0,0,0,null,0,null,0,0,0,0,0,0,null,null,0,0,0,0,0,null,null,0,0,null,0,null,0,null,0,0,0,null,0,0,null,0,0,null,0,0,0,0,0,0,0,0,0,0,null,0,0,0,null,0,0,0,0,0,null,0,0,0,null,null,0,0,0,0,0,0,null,0,0,null,null,0,null,0,0,null,0,0,null,0,0,0,0,0,null,0,null,0,null,null,null,0,0,0,0,0,0,null,null,null,0,0,0,0,0,null,null,null,0,null,null,0,null,null,null,null,0,null,0,null,0,0,0,null,null,0,null,null,null,0,0,0,null,null,0,0,0,0,null,null,0,0,null,0,0,0,null,0,0,null,0,null,0,0,0,0,null,0,0,0,0,0,0,0,null,0,null,null,null,0,0,0,0,0,null,0,0,0,0,0,0,0,0,0,null,null,null,null,0,null,null,null,null,0,0,null,null,0,null,0,0,0,0,0,null,0,0,0,0,null,0,null,null,null,null,null,null,null,0,0,0,0,null,0,0,null,0,0,0,0,0,0,0,null,0,null,null,0,null,null,null,null,null,null,0,0,null,null,0,null,null,null,null,null,0,null,0,0,0,null,0,0,0,0,0,0,0,0,null,0,0,0,0,0,null,null,null,0,0,null,0,0,null,0,null,null,0,0,null,null,null,0,0,null,null,null,null,0,0,0,0,0,null,0,0,null,0,0,0,null,0,0,0,0,null,0,null,0,0,0,0,0,null,null,null,0,0,0,0,0,0,0,null,null,null,null,0,null,0,null,null,null,0,0,0,null,0,null,null,null,0,null,0,0,null,null,null,0,null,null,0,null,null,0,0,0,null,0,null,null,null,null,0,0,0,0,0,0,0,0,0,0,null,0,0,0,0,null,0,null,null,0,null,null,0,0,null,null,0,0,null,0,0,0,0,0,0,0,0,0,0,0,null,0,0,0,0,0,0,0,0,null,0,0,0,0,0,0,0,null,null,0,null,null,0,null,0,null,0,null,0,0,0,0,0,null,null,null,null,null,null,0,0,null,0,0,null,0,0,0,0,null,null,null,null,null,0,null,null,0,null,0,null,null,null,0,null,null,null,null,0,0,0,0,null,null,0,null,null,null,0,0,0,null,0,0,0,0,0,0,null,0,null,null,0,0,null,null,null,null,0,null,null,null,null,null,null,null,null,0,null,null,null,null,0,null,0,null,0,null,0,0,null,0,null,null,0,null,0,null,0,null,null,0,0,null,0,null,0,0,0,0,0,0,null,0,0,0,0,null,null,null,null,null,0,0,0,0,0,0,null,0,0,0,null,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,null,0,0,0,0,0,null,0,null,0,0,0,0,0,0,null,0,0,0,null,null,null,null,null,null,null,null,0,null,0,null,0,null,null,null,0,null,null,null,0,0,null,null,null,0,0,0,0,0,0,null,null,null,null,null,0,0,null,0,0,null,null,null,null,null,null,0,null,0,null,null,null,0,0,0,null,0,0,null,0,0,null,null,null,null,null,null,0,0,0,0,0,null,null,0,null,null,0,0,0,0,0,0,0,null,null,null,0,0,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,0,null,null,null,null,null,null,null,0,null,null,0,null,0,0,null,null,0,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,0,0,null,0,0,0,null,null,null,null,0,0,null,null,null,null,0,0,0,0,null,null,0,0,null,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,null,null,null,null,null,0,0,null,null,null,null,null,null,null,null,null,null,null,null,null,0,0,0,0,null,null,0,null,null,null,null,null,0,null,null,null,null,null,null,0,0,null,0,null,0,0,0,0,null,null,null,null,null,null,0,0,0,0,0,0,0,0,0,null,null,null,null,0,0,null,null,null,null,0,0,null,null,0,null,0,null,0,null,null,0,null,null,null,null,0,null,0,null,null,null,null,0,0,null,0,0,0,null,0,0,0,null,0,null,null,null,null,0,null,null,null,null,null,null,null,null,0,0,0,0,null,0,null,0,null,0,null,0,0,0,0,0,null,0,0,0,null,null,null,null,0,0,0,0,null,0,0,null,null,0,null,null,0,null,0,0,null,0,0,0,null,0,0,null,null,null,0,0,null,null,null,null,null,0,0,0,null,0,0,0,0,0,0,0,0,null,null,0,0,null,0,null,null,null,0,0,null,null,null,0,0,null,0,null,null,0,null,null,0,0,null,null,null,0,0,null,null,0,null,0,null,0,0,null,null,null,0,0,null,null,null,null,0,0,null,0,null,null,null,null,0,0,0,0,0,0,null,null,null,0,0,null,0,null,null,null,null,0,null,0,null,null,0,0,null,null,0,0,0,0,null,0,null,null,null,null,null,null,null,null,null,0,0,0,null,0,null,null,0,0,null,0,0,0,null,0,null,null,null,0,null,0,null,null,0,null,0,0,0,0,0,0,0,0,0,null,null,0,0,0,null,null,null,null,null,0,0,null,null,null,null,0,0,0,0,0,null,0,0,0,null,null,null,null,null,0,null,null,0,0,0,0,0,null,null,0,0,0,0,null,null,null,0,0,null,null,0,null,null,0,0,0,null,0,null,0,null,0,null,null,0,0,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,0,0,null,null,null,null,null,0,null,0,0,0,0,null,0,0,0,null,null,0,null,null,0,null,null,0,null,null,null,null,null,null,0,0,0,0,0,0,0,null,null,null,null,null,null,0,0,null,0,null,0,null,null,null,null,null,0,null,null,null,null,null,0,0,0,0,null,null,null,null,null,null,null,null,0,0,0,0,0,null,0,0,null,0,0,0,0,0,0,0,null,0,0,0,null,null,0,null,null,null,null,null,null,null,null,0,null,null,null,0,null,0,null,0,0,null,null,0,0,null,0,0,0,null,0,0,0,null,0,null,null,null,null,0,null,0,null,0,null,null,null,null,null,null,0,0,0,null,null,0,null,null,null,0,0,null,null,null,null,0,null,0,null,null,null,0,null,0,0,0,0,0,0,null,0,0,null,null,null,0,null,0,null,null,0,null,null,null,null,null,null,null,null,null,null,0,null,0,0,null,null,null,null,0,null,0,null,null,null,null,0,0,null,null,0,null,null,0,0,0,0,null,0,null,null,0,null,null,null,0,null,0,0,0,null,0,0,0,0,0,null,null,null,null,null,0,null,0,null,0,null,null,0,null,null,null,null,null,null,null,null,null,0,null,0,0,0,null,null,null,null,0,null,null,null,0,null,null,null,null,0,null,null,null,null,null,null,null,null,0,null,0,null,null,null,0,null,null,null,null,null,0,null,0,0,0,0,null,null,null,0,0,0,null,0,0,0,null,0,null,null,null,null,null,null,null,null,null,null,null,null,0,0,0,null,null,null,null,null,null,null,0,0,0,0,0,0,null,null,null,0,0,null,null,null,0,0,null,0,0,0,0,null,null,null,0,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,0,0,0,0,0,null,0,0,null,null,null,0,0,0,0,0,null,null,null,null,null,0,0,0,null,0,null,null,null,null,0,0,0,null,null,null,0,null,null,0,0,null,null,0,0,null,null,null,null,null,null,null,0,null,0,null,null,null,null,0,0,null,null,0,0,0,0,0,null,null,0,null,null,0,0,0,0,0,0,null,null,null,0,null,null,null,0,0,null,null,null,null,null,null,null,null,null,null,0,0,null,0,null,null,0,null,0,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,0,null,0,null,null,0,null,null,0,0,null,null,null,0,null,null,0,0,null,null,0,0,0,0,0,0,0,0,null,null,0,0,null,null,null,null,null,null,null,null,0,0,0,null,null,null,null,0,null,0,null,0,null,null,null,null,0,0,null,null,null,null,null,0,0,0,null,0,null,null,null,0,null,null,0,0,null,null,null,null,0,null,null,null,null,null,0,0,null,null,null,null,null,null,0,0,null,null,null,0,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,0,0,null,null,null,null,null,null,0,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0]
const tree = buildTree(nums)

const memo = new Map();

const traverse = (root, grandparent, parent, sibling, mustAdd) => {
    if(isNaN(root?.val) || root.val == null) return 0;
    let storedMap = memo.get(root);

    if (!storedMap) {
        storedMap = new Map();
        memo.set(root, storedMap);
    }

    const key = `${grandparent},${parent},${sibling},${mustAdd}`;

    if (storedMap.has(key)) {
        return storedMap.get(key);
    }

    const result = (() => {
        let min = Infinity;

        const isParentExist = parent != null;
        const isParentHasHome =
            isParentExist &&
            (parent === true || grandparent === true || sibling === true);

        if ((isParentExist && !isParentHasHome) || mustAdd) {
            if (root.left != null && !isNaN(root.left.val) &&
                root.right != null && !isNaN(root.right.val)) {
                let a =
                    traverse(root.left, parent, true, false, false) +
                    traverse(root.right, parent, true, false, false) + 1;

                min = Math.min(min, a);
            } else if (root.left != null && !isNaN(root.left.val)) {
                let val =
                    traverse(root.left, parent, true, false, false) + 1;

                min = Math.min(min, val);
            } else if (root.right != null && !isNaN(root.right.val)) {
                let val =
                    traverse(root.right, parent, true, false, false) + 1;

                min = Math.min(min, val);
            } else {
                return 1;
            }
        } else {
            if (root.left != null && !isNaN(root.left.val) &&
                root.right != null && !isNaN(root.right.val)) {
                let a =
                    traverse(root.left, parent, false, true, false) +
                    traverse(root.right, parent, false, false, true);

                let b =
                    traverse(root.right, parent, false, true, false) +
                    traverse(root.left, parent, false, false, true);

                min = Math.min(min, a, b);

                let c =
                    traverse(root.left, parent, true, true, false) +
                    traverse(root.right, parent, true, false, false) + 1;

                let d =
                    traverse(root.right, parent, true, true, false) +
                    traverse(root.left, parent, true, false, false) + 1;

                min = Math.min(min, c, d);

                let e =
                    traverse(root.left, parent, false, false, false) +
                    traverse(root.right, parent, false, false, false);

                min = Math.min(min, e);
            } else if (root.left != null && !isNaN(root.left.val)) {
                let a = traverse(root.left, parent, false, false, false);
                min = Math.min(min, a);

                let b = traverse(root.left, parent, true, false, false) + 1;
                min = Math.min(min, b);
            } else if (root.right != null && !isNaN(root.right.val)) {
                let a = traverse(root.right, parent, false, false, false);
                min = Math.min(min, a);

                let b = traverse(root.right, parent, true, false, false) + 1;
                min = Math.min(min, b);
            } else {
                if (!parent) return parent === null ? 1 : 0;
                return 0;
            }
        }

        return min;
    })();

    storedMap.set(key, result);
    return result;
};

var minCameraCover = function(root) {
    if (root == null || isNaN(root.val)) return 0;
    memo.clear();

    return traverse(root, null, null, null, false);
};

console.log("constructMaximumBinaryTree(tree)", JSON.stringify(minCameraCover(tree)))
