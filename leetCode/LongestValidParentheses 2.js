/**
 * @param {string} s
 * @return {number}
 */
const runInnerLoop = (i, s) => {
  let stack = [];
  let max = 0
  for (let j = i; j < s.length; j++) {
    if (s[j] == "(") {
      stack.push('(');
    } else if (s[j] === ")" && stack[stack.length - 1] == "(") {
      stack.pop();
    } else {
      return max;
    }
    if (!stack.length) {
      max = Math.max(max, j - i + 1);
    }
  }
  return max
};

var longestValidParentheses_first = function (s) {
  let max = 0;
  for (let i = 0; i < s.length; i++) {
    max = Math.max(runInnerLoop(i, s) || 0, max);
  }
  return max;
};



var longestValidParentheses_singleLoop_failed = function (s) {
  let max = 0;
  let start = 0;
  let stack = [];
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    let skipCount = false
    if (s[i] == "(") {
      stack.push('(');
    } else if (s[i] === ")" && stack[stack.length - 1] == "(") {
      stack.pop();
      count += 2
    } else {
      stack=[]
      start = i+1
      skipCount = true
      count = 0
    }

    if(!skipCount && !stack.length){
        max = Math.max(max,i-start+1);
    }
  }
  return max;
};

var longestValidParentheses = function (s) {
    let stack = []
    let ans = []
    for(let i=0;i<s.length;i++){
      if(s[i]==="("){
        stack.push(i)
      }else if(stack.length && s[stack[stack.length-1]]==="("){
        ans.push([stack[stack.length-1], i])
        stack.pop()
      }else{
        stack=[]
      }
    }
    if(!ans.length) return 0
    // ans.sort((a,b)=>a[0]-b[0])
    // console.log("ans", ans);
    let max = 0;
    // let lastIndex = ans[0][1];
    // let continousLength = ans[0][1]-ans[0][0]+1;
    // max = Math.max(max,continousLength)
    // for(let i =1;i<ans.length;i++){
    //   if(ans[i][0] === lastIndex+1){
    //     continousLength += ans[i][1] - ans[i][0] + 1;
    //     lastIndex = ans[i][1];
    //     max = Math.max(max,continousLength);
    //   }else{
    //     continousLength = ans[i][1] - ans[i][0] + 1;
    //     lastIndex = ans[i][1];
    //     max = Math.max(max,continousLength);
    //   }
    // }
    const obj = {}
    for(let i=0;i<ans.length;i++){
      if(obj[ans[i][0]-1]){
        obj[ans[i][1]] = ans[i][1]-ans[i][0]+1 + obj[ans[i][0]-1]
      }else{
        obj[ans[i][1]] = ans[i][1]-ans[i][0]+1
      }
      max = Math.max(max,obj[ans[i][1]])
    }

    return max  
};


console.log(longestValidParentheses(")()())")); //4
console.log(longestValidParentheses("(()")); //2
console.log(longestValidParentheses("()(()())")); //8
console.log(longestValidParentheses("((()))())")); //8


