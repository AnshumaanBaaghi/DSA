var getSumAbsoluteDifferences = function(nums) {
    let result = [0];
    let sum = nums[0];
    for(let i=1;i<nums.length;i++){
        result.push((nums[i]*i)-sum);
        sum+=nums[i]
    }
    sum = nums[nums.length-1]
    for(let i=nums.length-2;i>=0;i--){
        result[i]+= sum-(nums[i]*(nums.length-1-i))
        sum+=nums[i]
    }
    return result
};


console.log(getSumAbsoluteDifferences([1,4,6,8,10]))