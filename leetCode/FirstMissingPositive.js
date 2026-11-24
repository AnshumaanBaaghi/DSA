var firstMissingPositive = function(nums) {
    for(let i = 0; i<nums.length;i++){
        if(nums[i] != i+1 && nums[i]>0 && nums[i]<=nums.length && nums[i] != nums[nums[i]-1]){
            let temp = nums[i]
            nums[i] = nums[temp-1]
            nums[temp-1] = temp
            i--;
        }
    }
    for(let i = 0;i<nums.length;i++){
        if(nums[i] != i+1){
            return i+1
        }
    }
    return nums.length+1
};

console.log(firstMissingPositive([5, 4, 3, 2, 1]));
console.log(firstMissingPositive([1, 3, 0, 2]));
console.log(firstMissingPositive([7,8,9,11,12]));
console.log(firstMissingPositive([3,4,-1,1]));
console.log(firstMissingPositive([1]));
console.log(firstMissingPositive([1,2,0]));
console.log(firstMissingPositive([2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,1]));
console.log(firstMissingPositive([1,1]));
