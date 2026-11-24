// const canFitIntoAnother = (parent, child) =>
//   parent[0] > child[0] && parent[1] > child[1];

// const getEnvelopCount = (envelopes, index, ans, count, dp, pre) => {
  // if (index >= envelopes.length) {
  //   return count;
  // }
  // // dp[index] = Math.max(dp[index] || 0, getEnvelopCount(envelopes, index + 1, ans, count, dp) || 0);
  // dp[index][pre] = Math.max(dp[index][pre] || 0, getEnvelopCount(envelopes, index + 1, ans, count, dp, pre) || 0);
  // if (
  //   ans.length === 0 ||
  //   canFitIntoAnother(ans[ans.length - 1], envelopes[index])
  // ) {
  //   ans.push(envelopes[index]);
  //   // dp[index] = Math.max(dp[index] || 0, getEnvelopCount(envelopes, index + 1, ans, count + 1, dp) || 0);
  //   dp[index][pre] = Math.max(dp[index][pre] || 0, getEnvelopCount(envelopes, index + 1, ans, count + 1, dp, index) || 0);
  //   ans.pop();
  // }
  // return dp[index][pre] || 0;
// };

// const getEnvelopCount = (envelopes, index, pre, dp) => {
//   if (index >= envelopes.length) {
//     return 0;
//   }

//   if (dp[index][pre] != undefined) return dp[index][pre];

//   const skip = getEnvelopCount(envelopes, index + 1, pre, dp);
//   let keep = 0;

//   if (pre == -1 || canFitIntoAnother(envelopes[pre], envelopes[index])) {
//     keep = 1 + (getEnvelopCount(envelopes, index+1, index, dp) || 0);
//   }
//   dp[index][pre] = Math.max(skip, keep);
  
//   return dp[index][pre];
// };

// const findNearestChild = (start, end, el, envelopes, preFound) => {
//   if(start > end) return preFound;
  
//   let midIndex = Math.floor(((end+start)+1)/2)
//   if(envelopes[midIndex][0] < el[0] && envelopes[midIndex][1] < el[1]){
//     preFound = findNearestChild(midIndex+1, end, el, envelopes, midIndex)
//   }else if(envelopes[midIndex][0] < el[0]){
//     // preFound = findNearestChild(midIndex+1, end, el, envelopes, preFound)
//     preFound = findNearestChild(midIndex+1, end, el, envelopes, preFound)
//     if(preFound == -1){
//        preFound = findNearestChild(start, midIndex-1, el, envelopes, preFound)
//     }
//   }else{
//     preFound = findNearestChild(start, midIndex-1, el, envelopes, preFound)
//   }
//   return preFound
// }
// const findNearestParent = (start, end, el, envelopes, preFound) => {
//   if(start > end) return preFound;
  
//   let midIndex = Math.floor(((end+start)+1)/2)
//   if(envelopes[midIndex][0] > el[0] && envelopes[midIndex][1] > el[1]){
//     preFound = findNearestParent(start, midIndex-1, el, envelopes, midIndex)
//   }else if(envelopes[midIndex][0] > el[0]){
//     // 2 case, most probably is on right side, but can be on left side as well, need to check both
//   // first priorty to left side
//     preFound = findNearestParent(start, midIndex-1, el, envelopes, preFound)
//     if(preFound == -1){
//        preFound = findNearestParent(midIndex+1, end, el, envelopes, preFound)
//     }
//   }else{
//     preFound = findNearestParent(start, midIndex-1, el, envelopes, preFound)
//   }
//   return preFound
// }


// var maxEnvelopes = function (envelopes) {
//   envelopes.sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));
//   const nearestChilds = {}
//   for(let i=0;i<envelopes.length;i++){
//     let nearestChild = findNearestChild(0, i-1, envelopes[i],envelopes, -1)
//     nearestChilds[i] = (isNaN(nearestChilds[nearestChild]) ? -1: nearestChilds[nearestChild]) + 1
//   }
//   const nearestParents = {}
//   for(let i=envelopes.length-1;i>=0;i--){
//     let nearestParent = findNearestParent(i+1, envelopes.length-1, envelopes[i],envelopes, -1)
//     nearestParents[i] = (isNaN(nearestParents[nearestParent]) ? -1: nearestParents[nearestParent]) + 1
//   }
//   let total = 0;
//   for(let i=0;i<envelopes.length;i++){
//     total = Math.max(total, 1 + nearestParents[i] + nearestChilds[i])
//   }
//   return total
// };



const findIndexToInsert = (el, arr, start, end, pre) =>{
  if(start > end) return pre
  let mid = Math.floor((start+end)/2);

  if(arr[mid] == el){
    return mid;
  }else if(arr[mid] > el){
    pre = findIndexToInsert(el, arr, start, mid-1, mid)
  }else{
    pre = findIndexToInsert(el, arr, mid+1, end, pre)
  }
  return pre
}

var maxEnvelopes = function (envelopes) {
  envelopes.sort((a, b) => (a[0] === b[0] ? b[1] - a[1] : a[0] - b[0]));
  // const ans = {}
  // return getEnvelopCount(envelopes, 0, -1, new Array(envelopes.length+1).fill(null).map(()=>({})));
  const longestSequence = [];
  for(let el of envelopes){
    if(!longestSequence.length || longestSequence[longestSequence.length-1] < el[1]){
      longestSequence.push(el[1])
    }else{
      longestSequence[findIndexToInsert(el[1], longestSequence, 0, longestSequence.length-1, -1)] = el[1]
    }
  }
  return longestSequence.length
};

// let envelopes = [[5,4],[6,4],[6,7],[2,3]]
// let envelopes = [[1,1],[1,1],[1,1]]
// let envelopes = [[5, 4], [6, 4], [6, 7], [2, 3], [5, 5], [7, 8], [5, 4], [8, 9], [9, 10], [10, 11]]
// let envelopes = [[2,100],[3,200],[4,300],[5,500],[5,400],[5,250],[6,370],[6,360],[7,380]]
// let envelopes = [[46,89],[50,53],[52,68],[72,45],[77,81]]
// let envelopes = [[6,10],[11,14],[6,1],[16,14],[13,2]]
let envelopes = [[15,8],[2,20],[2,14],[4,17],[8,19],[8,9],[5,7],[11,19]
,[8,11],[13,11],[2,13],[11,19],[8,11],[13,11],[2,13],[11,19],[16,1],[18,13],[14,17],[18,19]]


console.log(maxEnvelopes(envelopes))
