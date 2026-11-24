// Without DP working but not optimised
/*
const sub = new Set()

const recursion = (binary, i, str, dp) => {
    if(i >= binary.length) return 0;
    if(!isNaN(dp[i][str])) return dp[i][str]
    let count = 0
    if(!sub.has(str+binary[i])){
        sub.add(str+binary[i])
        count += 1
    }
    if(binary[i]=='0' && !str.length){
        dp[i][str] = recursion(binary, i+1, '', dp)
        count += dp[i][str]
    }else{
        dp[i][str] = recursion(binary, i+1, str, dp) + recursion(binary, i+1, str+binary[i], dp)
        count += dp[i][str]
    }
    return count
}

var numberOfUniqueGoodSubsequences = function(binary) {
    const dp = new Array(binary.length).fill({})
    return recursion(binary, 0, '', dp)
    // return sub.size
};

let binary = "01101"
console.log(numberOfUniqueGoodSubsequences(binary))

 */


// new approach


var numberOfUniqueGoodSubsequences = function(binary) {
    const valModulo = 1000000007;
    let hasAtLeastOneZreo = false;
    let endWithZero = 0;
    let endWithOne = 0;

    for(let i=0;i<binary.length;i++){
        if(binary[i] === '0'){
            if(!hasAtLeastOneZreo) hasAtLeastOneZreo = true;
            endWithZero  = (endWithZero + endWithOne)%valModulo
        }else{
            endWithOne = (endWithOne + endWithZero + 1)%valModulo
        }
    }
    return (endWithZero + endWithOne + (hasAtLeastOneZreo ? 1 : 0))%valModulo
};


const testCases = [
  ["0", 1],
  ["1", 1],
  ["00", 1],
  ["01", 2],
  ["10", 3],
  ["11", 2],
  ["000", 1],
  ["111", 3],
  ["001", 2],
  ["100", 4],

  ["0000", 1],
  ["1111", 4],
  ["00001", 2],
  ["11110", 9],
  ["11111", 5],
  ["00011", 3],
  ["11000", 9],
  ["111000", 13],

  ["101", 5],
  ["010", 3],
  ["1010", 8],
  ["0101", 5],
  ["10101", 13],
  ["01010", 8],
  ["101010", 21],
  ["010101", 13],

  ["01101", 8],
  ["11010", 13],
  ["10111", 9],
  ["11011", 11],
  ["10011", 10],
  ["01110", 7],
  ["101101", 19],
  ["110101", 21],
  ["0110110", 19],

  // Large inputs
  ["1".repeat(100), 100],
  ["0".repeat(100), 1],
  ["10".repeat(50), 470199269],
  ["01".repeat(50), 782204094],
];

let passed = 0;
let failed = 0;

const failedTests = [];
const results = [];

testCases.forEach(([binary, expected], index) => {
  try {
    const actual = numberOfUniqueGoodSubsequences(binary);

    const isPassed = actual === expected;

    if (isPassed) {
      passed++;
    } else {
      failed++;

      failedTests.push({
        testCase: index + 1,
        binary,
        expected,
        actual
      });
    }

    results.push({
      testCase: index + 1,
      input: binary.length > 30
        ? `${binary.substring(0, 15)}... (${binary.length} chars)`
        : binary,
      expected,
      actual,
      result: isPassed ? "PASS" : "FAIL"
    });

  } catch (error) {
    failed++;

    failedTests.push({
      testCase: index + 1,
      binary,
      expected,
      actual: "Runtime Error",
      error: error.message
    });

    results.push({
      testCase: index + 1,
      input: binary,
      expected,
      actual: "Runtime Error",
      result: "FAIL"
    });
  }
});

console.table(results);

console.log("\n========== TEST SUMMARY ==========");
console.log("Total:", testCases.length);
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log(
  "Pass Percentage:",
  ((passed / testCases.length) * 100).toFixed(2) + "%"
);

if (failedTests.length) {
  console.log("\n========== FAILED TEST DETAILS ==========");
  console.table(failedTests);
} else {
  console.log("\nALL TEST CASES PASSED!");
}

