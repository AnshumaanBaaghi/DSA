var productExceptSelf = function(nums) {

    let maxProduct = 1;
    let hasZero = 0;

    for(let num of nums){
        if(num == 0){
            hasZero++
        }else{
            maxProduct *= num
        }
    }
    if(hasZero>1) return new Array(nums.length).fill(0)
    const ans = [];
    if(hasZero){
      for(let num of nums){
            if(num == 0) ans.push(maxProduct)
            else ans.push(0)
        }      
    }else{
        for(let num of nums){
            ans.push(maxProduct/num)
        }
    }
    return ans
};

const nums = [-1, 1, 0, -3, 3];

console.log(productExceptSelf(nums))