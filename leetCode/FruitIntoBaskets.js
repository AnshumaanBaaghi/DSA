var totalFruit = function(fruits) {
    let start = 0;
    let end = 0;
    let maxVal = 0;
    let obj = {}
    while(end<fruits.length){
        if(!obj[fruits[end]]){
            if(Object.keys(obj).length<2){
                obj[fruits[end]] = 1;
            }else{
                while(Object.keys(obj).length > 1){
                    obj[fruits[start]]--;
                    if(obj[fruits[start]]==0){
                        delete obj[fruits[start]]
                    }
                    start++;
                }
                obj[fruits[end]] = 1;
            }
        }else{
            obj[fruits[end]]++;
        }
        maxVal = Math.max(maxVal, end-start+1)
        end++
    }
    return maxVal
};

let fruits = [1,2,3,2,2]
console.log('totalFruit', totalFruit(fruits))