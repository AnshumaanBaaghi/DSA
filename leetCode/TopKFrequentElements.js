var topKFrequent = function(nums, k) {
    const obj = {}
    for(let num of nums){
        obj[num] = (obj[num] || 0) + 1;
    }
    const ans = []
    for(let key in obj){
        ans.push({
            val: obj[key],
            num: key
        })
    }
    ans.sort((a,b)=>b.val - a.val)
    return ans.slice(0,k).map((el)=>Number(el.num))
    
};


const nums = [1, 1, 1, 2, 2, 3];
const k = 2;

console.log(topKFrequent(nums,k))