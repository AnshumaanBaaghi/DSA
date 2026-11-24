const getPossibleSingleValuePairsCount = (n) =>{
    if(n <=2) return 1;
    let val = 1;
    for(let i = 2; i < n; i++){
        val *= i
    }
    return val
}

const generateSequences = (n,k,str) =>{
    if(k==1) return str;
    else if(k == 0) return str.split('').reverse().join('');

    let newStr = '';
    let possiblePairForSingleN = getPossibleSingleValuePairsCount(n);
    let nextK = k%possiblePairForSingleN
    let skipRounds = k>possiblePairForSingleN ? ((possiblePairForSingleN ==1 && k == 2) ? 1: (nextK == 0 ? (k/possiblePairForSingleN) -1 :Math.floor(k/possiblePairForSingleN))): 0

    let newChar = null;
    for(let i=0;i<str.length;i++){
        if(i == skipRounds){
            newChar = str[i]
        }else{
           newStr += str[i] 
        }
    }
    return newChar + generateSequences(n-1, nextK, newStr)
}


var getPermutation = function(n, k) {
    let x=""
    for(let i=1;i<=n;i++){
        x+=String(i);
    }
    return generateSequences(n,k,x)
};

const testCases = [
  // n = 1
  { n: 1, k: 1, expected: "1" },

  // n = 2
  { n: 2, k: 1, expected: "12" },
  { n: 2, k: 2, expected: "21" },

  // n = 3
  { n: 3, k: 1, expected: "123" },
  { n: 3, k: 2, expected: "132" },
  { n: 3, k: 3, expected: "213" },
  { n: 3, k: 4, expected: "231" },
  { n: 3, k: 5, expected: "312" },
  { n: 3, k: 6, expected: "321" },

  // n = 4
  { n: 4, k: 1, expected: "1234" },
  { n: 4, k: 2, expected: "1243" },
  { n: 4, k: 5, expected: "1423" },
  { n: 4, k: 9, expected: "2314" },
  { n: 4, k: 12, expected: "2431" },
  { n: 4, k: 13, expected: "3124" },
  { n: 4, k: 18, expected: "3421" },
  { n: 4, k: 23, expected: "4312" },
  { n: 4, k: 24, expected: "4321" },

  // n = 5
  { n: 5, k: 1, expected: "12345" },
  { n: 5, k: 2, expected: "12354" },
  { n: 5, k: 5, expected: "12534" },
  { n: 5, k: 6, expected: "12543" },
  { n: 5, k: 24, expected: "15432" },
  { n: 5, k: 25, expected: "21345" },
  { n: 5, k: 42, expected: "24531" },
  { n: 5, k: 48, expected: "25431" },
  { n: 5, k: 49, expected: "31245" },
  { n: 5, k: 55, expected: "32145" },
  { n: 5, k: 57, expected: "32415" },
  { n: 5, k: 60, expected: "32541" },
  { n: 5, k: 61, expected: "34125" },
  { n: 5, k: 73, expected: "41235" },
  { n: 5, k: 97, expected: "51234" },
  { n: 5, k: 119, expected: "54312" },
  { n: 5, k: 120, expected: "54321" },

  // n = 6
  { n: 6, k: 1, expected: "123456" },
  { n: 6, k: 2, expected: "123465" },
  { n: 6, k: 25, expected: "132456" },
  { n: 6, k: 119, expected: "165423" },
  { n: 6, k: 360, expected: "365421" },
  { n: 6, k: 400, expected: "425361" },
  { n: 6, k: 719, expected: "654312" },
  { n: 6, k: 720, expected: "654321" },

  // n = 7
  { n: 7, k: 1, expected: "1234567" },
  { n: 7, k: 2, expected: "1234576" },
  { n: 7, k: 7, expected: "1235467" },
  { n: 7, k: 25, expected: "1243567" },
  { n: 7, k: 720, expected: "1765432" },
  { n: 7, k: 2520, expected: "4376521" },
  { n: 7, k: 2521, expected: "4512367" },
  { n: 7, k: 5039, expected: "7654312" },
  { n: 7, k: 5040, expected: "7654321" },
];

// Run test cases
testCases.forEach(({ n, k, expected }, index) => {
  const actual = getPermutation(n, k);

  if(actual !== expected){
      console.log(`Input: n=${n}, k=${k}`);
      console.log(`Expected: ${expected}`);
      console.log(`Actual: ${actual}`);
      console.log("--------------------------");
  }
});
