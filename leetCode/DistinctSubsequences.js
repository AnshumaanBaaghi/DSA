const findMactehs = (s, t, p1, p2, dp) => {
    if(p2 == t.length) return 1
    else if(p1 >= s.length) return 0;

    if((dp[p1][p2]) != -1) return dp[p1][p2]
    if(s[p1] == t[p2]){
        dp[p1][p2] = findMactehs(s, t, p1+1, p2, dp) + findMactehs(s, t, p1+1, p2+1, dp)
        return dp[p1][p2]
    }
    
    dp[p1][p2] = findMactehs(s, t, p1+1, p2, dp)
    return dp[p1][p2]
}

var numDistinct = function(s, t) {
    const dp = new Array(s.length).fill(null).map(()=> new Array(t.length).fill(-1))
    return findMactehs(s,t,0,0, dp)
};

const testCases = [
  // 1. Standard examples
  { s: "rabbbit", t: "rabbit", expected: 3 },
  { s: "babgbag", t: "bag", expected: 5 },
  { s: "abc", t: "abc", expected: 1 },

  // 2. Empty string cases
  { s: "", t: "", expected: 1 },
  { s: "abc", t: "", expected: 1 },
  { s: "", t: "a", expected: 0 },

  // 3. Single character cases
  { s: "a", t: "a", expected: 1 },
  { s: "a", t: "b", expected: 0 },
  { s: "b", t: "a", expected: 0 },
  { s: "a", t: "aa", expected: 0 },

  // 4. Repeated characters
  { s: "aaaaa", t: "a", expected: 5 },
  { s: "aaaaa", t: "aa", expected: 10 },
  { s: "aaaaa", t: "aaa", expected: 10 },
  { s: "aaaab", t: "ab", expected: 4 },
  { s: "1122", t: "12", expected: 4 },

  // 5. Character ordering
  { s: "ABCDE", t: "ACE", expected: 1 },
  { s: "ABCDE", t: "AEC", expected: 0 },
  { s: "abcdef", t: "fed", expected: 0 },
  { s: "abcd", t: "abcd", expected: 1 },
  { s: "abcd", t: "abcde", expected: 0 },

  // 6. Multiple possible subsequences
  { s: "ababa", t: "aba", expected: 4 },
  { s: "abcabc", t: "abc", expected: 4 },
  { s: "abcabc", t: "ac", expected: 3 },
  { s: "abcabc", t: "cc", expected: 1 },
  { s: "mississippi", t: "isi", expected: 14 },

  // 7. Numeric characters
  { s: "12345", t: "135", expected: 1 },
  { s: "112233", t: "123", expected: 8 },

  // 8. Larger inputs
  {
    s: "a".repeat(30),
    t: "a".repeat(15),
    expected: 155117520
  },
  {
    s: "a".repeat(33),
    t: "a".repeat(16),
    expected: 1166803110
  }
];

let passed = 0;
let failed = 0;
const failedTests = [];
const results = [];

testCases.forEach((test, index) => {
  let actual;

  try {
    actual = numDistinct(test.s, test.t);

    const isPassed = actual === test.expected;

    if (isPassed) {
      passed++;
    } else {
      failed++;

      failedTests.push({
        testCase: index + 1,
        s: test.s,
        t: test.t,
        expected: test.expected,
        actual: actual
      });
    }

    results.push({
      Test: index + 1,
      Input: `s="${test.s}", t="${test.t}"`,
      Expected: test.expected,
      Actual: actual,
      Result: isPassed ? "PASS" : "FAIL"
    });

  } catch (error) {
    failed++;

    failedTests.push({
      testCase: index + 1,
      s: test.s,
      t: test.t,
      expected: test.expected,
      actual: "Runtime Error",
      error: error.message
    });

    results.push({
      Test: index + 1,
      Input: `s="${test.s}", t="${test.t}"`,
      Expected: test.expected,
      Actual: "Runtime Error",
      Result: "FAIL"
    });
  }
});

// Display individual test results
console.table(results);

// Display summary
console.log("========== TEST SUMMARY ==========");
console.log("Total Test Cases:", testCases.length);
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log(
  "Pass Percentage:",
  ((passed / testCases.length) * 100).toFixed(2) + "%"
);

// Display failed test details
if (failedTests.length > 0) {
  console.log("========== FAILED TEST DETAILS ==========");
  console.table(failedTests);
} else {
  console.log("========== ALL TEST CASES PASSED ==========");
}
