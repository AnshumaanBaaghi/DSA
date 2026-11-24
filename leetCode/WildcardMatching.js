const checkkk = (p1,p2, s,p, dp) => {
    if(p1 > s.length && p2 > p.length){
        return true
    }else if(p1 > s.length || p2 > p.length){
        return false
    }
    if(dp[p1]?.[p2] != -1 && dp[p1]?.[p2] != undefined) return dp[p1][p2];
    if(p[p2] == '*'){
        dp[p1][p2] = checkkk(p1+1,p2, s,p, dp) ||
        checkkk(p1,p2+1, s,p, dp) ||
        checkkk(p1+1,p2+1, s,p, dp)
        return dp[p1][p2]
    }else if(p[p2] == '?'){
        dp[p1][p2] = checkkk(p1+1,p2+1, s,p, dp)
        return dp[p1][p2]
    }else{
        dp[p1][p2] =(p[p2] == s[p1]) && checkkk(p1+1,p2+1, s,p, dp)
        return dp[p1][p2]
    }
}


var isMatch = function(s, p) {
  const dp = new Array(s.length+1).fill(-1).map(()=>new Array(p.length+1).fill(-1))
    return checkkk(0,0, s,p, dp)
};


const testCases = [
  { s: "aa", p: "a", expected: false },
  { s: "aa", p: "*", expected: true },
  { s: "cb", p: "?a", expected: false },
  { s: "adceb", p: "*a*b", expected: true },
  { s: "acdcb", p: "a*c?b", expected: false },

  { s: "", p: "", expected: true },
  { s: "", p: "*", expected: true },
  { s: "", p: "?", expected: false },
  { s: "a", p: "", expected: false },
  { s: "a", p: "?", expected: true },

  { s: "abc", p: "???", expected: true },
  { s: "abc", p: "??", expected: false },
  { s: "abc", p: "????", expected: false },
  { s: "abc", p: "a*c", expected: true },
  { s: "abc", p: "a*d", expected: false },
  { s: "abc", p: "*c", expected: true },
  { s: "abc", p: "a*", expected: true },
  { s: "abc", p: "*b*", expected: true },
  { s: "abc", p: "a?c", expected: true },
  { s: "abc", p: "a??", expected: true },
  { s: "abc", p: "?b?", expected: true },
  { s: "abc", p: "??d", expected: false },
  { s: "abc", p: "*d*", expected: false },

  { s: "abc", p: "a**c", expected: true },
  { s: "abc", p: "***", expected: true },
  { s: "abc", p: "**a**c**", expected: true },
  { s: "abc", p: "*a*d", expected: false },

  { s: "mississippi", p: "m??*ss*?i*pi", expected: false },
  { s: "aaab", p: "a*b", expected: true },
  { s: "ab", p: "*?*?*", expected: true },
  { s: "ab", p: "*?*?*?", expected: false },
  { s: "aaaa", p: "a*a", expected: true },
  { s: "aaaa", p: "a?aa", expected: true },
  { s: "aaaa", p: "a?ab", expected: false },

  { s: "abcde", p: "a*e", expected: true },
  { s: "abcde", p: "a*d", expected: false },
  { s: "abcde", p: "*abcde*", expected: true },
  { s: "abcde", p: "bcd", expected: false },
  { s: "ab", p: "a*b*c", expected: false },

  { s: "abefcdgiescdfimde", p: "ab*cd?i*de", expected: true },

  { s: " ", p: "?", expected: true },
  { s: " ", p: "*", expected: true },
  { s: "a b", p: "a?b", expected: true },

  { s: "abc", p: "a?*", expected: true },
  { s: "abc", p: "*?c", expected: true },
  { s: "a", p: "**?**", expected: true },
  { s: "a", p: "**??**", expected: false },

  { s: "abcdef", p: "*?*?*?*?*?*?*", expected: true },
  { s: "abcdef", p: "*?*?*?*?*?*?*?", expected: false },
];

let passed = 0;
let failed = 0;

for (const { s, p, expected } of testCases) {
  const result = isMatch(s, p);
  const status = result === expected ? "PASS" : "FAIL";

  console.log({
    status,
    s,
    p,
    actual: result,
    expected,
  });

  if (result === expected) {
    passed++;
  } else {
    failed++;
  }
}

console.log(`\nTotal: ${testCases.length}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);


