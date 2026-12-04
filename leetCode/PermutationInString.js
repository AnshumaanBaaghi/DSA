var checkInclusion = function(s1, s2) {
    const charCount = {};
    for(let char of s1){
        charCount[char] = (charCount[char] || 0) + 1;
    }
    let start = 0;
    for(let end = 0; end < s2.length;end++){
        if(!charCount[s2[end]]){
            while(start<end && !charCount[s2[end]]){
                charCount[s2[start++]]++;
            }
            if(!charCount[s2[end]]) start = end+1
            else {
                if(end-start+1 === s1.length) return true
                charCount[s2[end]]--;
            }
        }else{
            if(end-start+1 === s1.length) return true
            charCount[s2[end]]--;
        }
    }
    return false
    
};

const s1 = "hello";
const s2 = "ooolleoooleh";

console.log(checkInclusion(s1,s2))