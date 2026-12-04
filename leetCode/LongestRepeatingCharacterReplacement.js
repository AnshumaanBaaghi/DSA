const slideAndCountMaxChar = (char, arr, k) => {
    let max = 0;
    // let count = 0;
    let start = 0;
    let remaingReplaces = k
    for(let end =0;end<arr.length;end++){
        if(arr[end] == char){
        }else if(arr[end] != char && remaingReplaces){
            remaingReplaces--;
        }else{
            while(start<end && arr[start] == char){
                start++;
            }
            start++;
        }
        max = Math.max(max, end-start+1)
    }
    return max
}


var characterReplacement = function(s, k) {

    const uniqueChar = {};
    for(let char of s){
        uniqueChar[char] = true
    }
    let max = 1;
    for(let key in uniqueChar){
        max = Math.max(max, slideAndCountMaxChar(key, s, k))
    }
    return max
};


const s = "AABABBA";
const k = 1;

console.log(characterReplacement(s,k))