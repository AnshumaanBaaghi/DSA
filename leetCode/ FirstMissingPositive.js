var firstMissingPositive = function (nums) {
  let min = Infinity;
  let max = -Infinity;
  let expected = null;

  for (let num of nums) {
    if (expected === null) {
      expected = num+1;
    }
    if (min > num) {
      min = num;
    }
    if (max < num) {
      max = num;
    }
    if(expected === num){
        expected++;
    }
  }
};
