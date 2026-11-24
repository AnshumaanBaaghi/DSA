
var isNumber = function(s) {
    const numberSet = new Set(['0','1','2','3','4','5','6','7','8','9'])
    if(!s.trim().length) return false
    let gotE = false
    let gotDot = false
    for(let i=0;i<s.length;i++){
        if(s[i] == '+' || s[i] == '-'){
            if(s[i-1] && s[i-1] != 'e' && s[i-1] != 'E') return false
            if(!s[i+1] || (s[i+1] != '.' && isNaN(s[i+1]))){
                return false
            }
            continue
        }else if(s[i] == '.'){      
            if(gotDot || gotE){
                return false
            }
            gotDot = true
            if((!s[i-1] && !s[i+1]) || (isNaN(s[i-1]) && isNaN(s[i+1]))){
                return false
            }
            continue
        }else if(s[i] == 'e' || s[i] == 'E'){
            if(gotE || (!s[i-1] || !s[i+1])){
                return false
            }
            let leftCheck = !isNaN(s[i-1]) || (["+","-","."].includes(s[i-1]) && !isNaN(s[i-2]))
            let rightCheck = !isNaN(s[i+1]) || (["+","-"].includes(s[i+1]) && !isNaN(s[i+2]))
            if(!(leftCheck) || !(rightCheck)){
                return false
            }
            gotE = true
            continue
        }
        else if (!numberSet.has(s[i])){
            return false
        }
    }
    return true
    
};

const testCases = [
  // Valid integers
  ["0", true],
  ["123", true],
  ["+123", true],
  ["-456", true],
  ["0000", true],
  ["+0", true],
  ["-0", true],

  // Valid decimals
  ["0.0", true],
  ["123.456", true],
  ["000.123", true],
  ["123.", true],
  [".123", true],
  ["+.123", true],
  ["-.123", true],
  ["+123.", true],
  ["-123.456", true],

  // Valid exponents
  ["1e1", true],
  ["1E1", true],
  ["1e+1", true],
  ["1e-1", true],
  ["+1e10", true],
  ["-1E-10", true],
  ["1.2e3", true],
  ["1.2E+3", true],
  ["1.2e-3", true],
  [".5e2", true],
  ["5.e2", true],
  ["+.5E-2", true],
  ["-5.E+2", true],
  ["00012.3400", true],
  ["1e999999", true],

  // Invalid empty or incomplete numbers
  ["", false],
  [" ", false],
  [".", false],
  ["+", false],
  ["-", false],
  ["+.", false],
  ["-.", false],
  ["e", false],
  ["E", false],
  ["1e", false],
  ["1E+", false],
  ["1e-", false],
  ["e1", false],
  ["E-1", false],

  // Invalid decimal formats
  ["1..2", false],
  ["1.2.3", false],
  ["..", false],
  [".e1", false],
  ["-.e2", false],

  // Invalid signs
  ["++1", false],
  ["--1", false],
  ["+-1", false],
  ["-+1", false],
  ["1e++2", false],
  ["1e--2", false],
  ["1e+-2", false],

  // Invalid exponents
  ["1ee2", false],
  ["1.2e3.4", false],
  ["99e2.5", false],
  ["99e992.5", false],
  ["3e2.0", false],
  ["1e0.1", false],
  ["1.e", false],
  ["1e+2.5", false],
  ["+e-3", false],
  [".e22", false],

  // Invalid characters
  ["1a", false],
  ["12abc", false],
  ["abc12", false],
  ["1 2", false],
  ["1e2a", false],
  ["1_000", false],
  ["0x10", false],
  ["NaN", false],
  ["Infinity", false],
  ["1d3", false],

  // Invalid whitespace
  [" 1", false],
  ["1 ", false],
  [" 1 ", false],
  ["\t1", false],
  ["1\n", false],
  ["1\t2", false],
  ["1,2", false],
  ["1/2", false],
  ["1% ", false],
  ["１", false],

  // Additional edge cases
  ["0.", true],
  [".0", true],
  ["00.", true],
  ["-.0", true],
  ["+0.", true],
  ["00e0", true],
  ["00.00e00", true],
  [".1e1", true],
  ["1.e1", true],
  ["1e+0", true],
  ["1e-0", true],
  ["+1.", true],
  ["-1.e-2", true],
  ["++1.0", false],
  ["1E+-1", false],

  // 20 Additional test cases
  ["+007.050", true],
  ["-000.0001", true],
  ["1234567890.0987654321", true],
  ["+3E+7", true],
  ["-7.25e+12", true],
  ["000.000e-0002", true],
  ["9.e0", true],
  ["+.8E9", true],
  ["-.8e+9", true],
  ["46.e-10", true],

  ["1e.e2", false],
  ["1e+-1", false],
  ["1.2e--3", false],
  ["2..", false],
  ["..2", false],
  ["1e 2", false],
  ["+ 1", false],
  ["1.2.3e4", false],
  ["--.5", false],
  ["3e+ 2", false],

  // Additional sign-placement test cases
  ["6+1", false],
  ["6-1", false],
  ["1++2", false],
  ["1--2", false],
  ["12+34", false],
  ["12-34", false],
  ["1.2+3", false],
  ["1.2-3", false],
  [".5+1", false],
  [".5-1", false],

  ["1e+2", true],
  ["1e-2", true],
  ["+1e+2", true],
  ["-1e-2", true],
  ["1.5e+3", true],
  ["1.5e-3", true],
  ["+6.2E-4", true],
  ["-6.2E+4", true],
  ["1e2+3", false],
  ["1e2-3", false],
];

// {
//     console.log(isNumber('\t1'))
//     return
// }

let passed = 0;
let failed = 0;

for (const [s, expected] of testCases) {
  const actual = isNumber(s);
  const isPassed = actual === expected;

  if (isPassed) {
    passed++;
  } else {
    failed++;
    console.log(
      `${isPassed ? "PASS" : "FAIL"} | s=${JSON.stringify(s)} | expected=${expected} | actual=${actual}`
    );
  }

}

console.log("\n========== TEST SUMMARY ==========");
console.log(`Total:  ${testCases.length}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);