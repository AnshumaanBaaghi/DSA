var dailyTemperatures = function(temperatures) {
  const ans = new Array(temperatures.length).fill(0);
  const stack = [];
  for(let i=temperatures.length-1; i>=0;i--){
    while(stack.length && temperatures[stack[stack.length-1]] <= temperatures[i]){
      stack.pop()
    }
    if(stack.length){
      ans[i] = stack[stack.length-1] - i
    }
    stack.push(i)
  }
  return ans
};

const temperatures = [73, 74, 75, 71, 69, 72, 76, 73];

console.log(dailyTemperatures(temperatures));