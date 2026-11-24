let uniqueStr = new Set()
const traverse = (s,i, stack, validStr) => {
  if(!stack.length){
    uniqueStr.add(s.slice(0,i+1) + validStr.split("").reverse().join(""))
    return
  }
  if(i < 0) return
  if(s[i] == s[stack[stack.length-1]]){
    if(s[i] == '(' && i >= stack[stack.length-1]){
      //  2 options skip removal or remove
      let temp = stack.pop()
      traverse(s,i-1, stack, validStr)
      stack.push(temp)
      traverse(s,i-1, stack, validStr+s[i])
    }else if(s[i] == ')' && i <= stack[stack.length-1]){
      //  2 options skip removal or remove
      let temp = stack.pop()
      traverse(s,i-1, stack, validStr)
      stack.push(temp)
      traverse(s,i-1, stack, validStr+s[i])
    }else{
      traverse(s,i-1, stack, validStr+s[i])
    }
  }else{
    traverse(s,i-1, stack, validStr+s[i])
  }
}

var removeInvalidParentheses = function(s) {
    const stack = [];
    let totalBrackets = 0
    for(let i=0;i<s.length;i++){
      if(s[i] == '('){
        stack.push(i)
        totalBrackets++
      }else if(s[i] == ')'){
        if(stack.length && s[stack[stack.length-1]] == '('){
          stack.pop()
        }else{
          stack.push(i)
        }
        totalBrackets++
      }
    }
    if(!stack.length) return [s];

    traverse(s,s.length-1,stack,'')
    return Array.from(uniqueStr)
};


const testCases = [
  {
    input: "(a)())()",
    expected: ["(a())()", "(a)()()"]
  },
  {
    input: "()())()",
    expected: ["(())()", "()()()"]
  },
  {
    input: ")(",
    expected: [""]
  },
  {
    input: "abc",
    expected: ["abc"]
  },
  {
    input: "(((",
    expected: [""]
  },
  {
    input: ")))",
    expected: [""]
  },
  {
    input: "((a))",
    expected: ["((a))"]
  },
  {
    input: "(a(b(c)d)",
    expected: ["(a(bc)d)", "(ab(c)d)", "a(b(c)d)"]
  },
  {
    input: "n",
    expected: ["n"]
  },
  {
    input: "()())()(((",
    expected: ["(())()", "()()()"]
  },
  {
    input: "((a))())",
    expected: ["((a)())", "((a))()"]
  },
  {
    input: "())((())",
    expected: ["()(())"]
  },
  {
    input: "(((k))",
    expected: ["((k))"]
  },
  {
    input: "())())",
    expected: ["(())", "()()"]
  },
  {
    input: "(((()",
    expected: ["()"]
  },
  {
    input: "(()))(()",
    expected: ["(())()"]
  },
  {
    input: "(x))y(z(",
    expected: ["(x)yz"]
  },
  {
    input: "((a)(b))())",
    expected: ["((a(b))())", "((a)(b)())", "((a)(b))()"]
  },
  {
    input: "(()())",
    expected: ["(()())"]
  },
  {
    input: "())(())(()",
    expected: ["()(())()"]
  },
   {
    input: "((((((((((((a))))))))))))",
    expected: ["((((((((((((a))))))))))))"]
  },
  {
    input: "((((((((((((((((((((((((((",
    expected: [""]
  },
  {
    input: "))))))))))))))))))))))))))",
    expected: [""]
  },
  {
    input: "a)b)c)d)e)f)g)h)i)j)k)l)m",
    expected: ["abcdefghijklm"]
  },
  {
    input: "(a)(b)(c)(d)(e)(f)(g)(h)(",
    expected: ["(a)(b)(c)(d)(e)(f)(g)(h)"]
  },
  {
    input: "((a))((b))((c))((d))((e)",
    expected: ["((a))((b))((c))((d))(e)"]
  },
  {
    input: "(()))(()))(()))(()))(()))",
    expected: ["(())(())(())(())(())"]
  },
  {
    input: "((((a))))((((b))))((((c))",
    expected: ["((((a))))((((b))))(((c)))"]
  },
  {
    input: "a(b(c(d(e)f)g)h)i)j)k)l)m",
    expected: ["a(b(c(d(e)f)g)h)ijkl m"]
  },
  {
    input: "((a)(b)(c)(d)(e)(f)(g)(h))",
    expected: ["((a)(b)(c)(d)(e)(f)(g)(h))"]
  },
  {
    input: "((((((((((((()))))))))))))",
    expected: ["((((((((((((()))))))))))))"]
  },
  {
    input: ")(a)(b)(c)(d)(e)(f)(g)(h)(",
    expected: ["(a)(b)(c)(d)(e)(f)(g)(h)"]
  },
  {
    input: "(((()))(()))(((()))(()))(((",
    expected: ["(((()))(()))(((()))(()))"]
  },
  {
    input: "((((a))))))))))))))))))))",
    expected: ["((((a))))"]
  },
  {
    input: "(()(()(()(()(()(()(()(()(",
    expected: ["(()(()(()(()(()(()(())))"]
  }
];

let passed = 0;
let failed = 0;

for (const test of testCases) {
  let s = test.input;
    uniqueStr = new Set()
  const actual = removeInvalidParentheses(s);

  // Sort both arrays because output order doesn't matter
  const actualSorted = [...actual].sort();
  const expectedSorted = [...test.expected].sort();

  // Check uniqueness and correctness
  const hasDuplicates = new Set(actual).size !== actual.length;

  const isCorrect =
    !hasDuplicates &&
    JSON.stringify(actualSorted) === JSON.stringify(expectedSorted);

  console.log("Input:", s);
  console.log("Output:", actual);

  if (!isCorrect) {
    failed++;

    console.error("❌ TEST FAILED");
    console.error("Actual Output:", actual);
    console.error("Expected Output:", test.expected);
  } else {
    passed++;
  }

  console.log("----------------------------");
}

console.log(`Total: ${testCases.length}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
