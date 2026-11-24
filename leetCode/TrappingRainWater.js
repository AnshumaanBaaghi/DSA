var trap = function(height) {
    const stack = [];
    const pairs = [];
  for(let i = 0; i<height.length;i++){
    let start = -1;
    while(stack.length && height[stack[stack.length-1]] <= height[i]){
      start = stack.pop()
    }
    stack.push(i)
    if(start != -1){
      pairs.push([start,i])
    }
  }
  const stack2 = []
  for(let i = height.length-1; i>=0;i--){
    let start = -1;
    while(stack2.length && height[stack2[stack2.length-1]] <= height[i]){
      start = stack2.pop()
    }
    stack2.push(i)
    if(start != -1){
      pairs.push([i,start])
    }
  }

  pairs.sort((a,b)=> a[0]-b[0])

  let lastIndex = -Infinity;
  let total = 0;

  for(let i=0;i<pairs.length;i++){
    if(lastIndex > pairs[i][0] || (pairs[i][1]-pairs[i][0] == 1)) continue;
    let min = Math.min(height[pairs[i][0]], height[pairs[i][1]])

    for(let j = pairs[i][0]+1;j<pairs[i][1];j++){
      total += min-height[j]
    }
    lastIndex = pairs[i][1]
  }
  return total
};

console.log(trap([4,2,3]))