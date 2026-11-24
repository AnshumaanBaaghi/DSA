var fullJustify = function (words, maxWidth) {
  const ans = [];
  let countWithSpace = 0;
  let countWithOutSpace = 0;
  let start = 0;
  for (let i = 0; i < words.length; i++) {
    if (countWithSpace + words[i].length <= maxWidth) {
      countWithSpace += words[i].length + 1;
      countWithOutSpace += words[i].length;
    } else {
      let preIndex = i - 1;
      //   console.log("preIndex", preIndex);
      //   console.log("start", start);
      let totalWords = preIndex - start;
      //   console.log("totalWords", totalWords);
      //   console.log("maxWidth", maxWidth);
      //   console.log("countWithOutSpace", countWithOutSpace);
      let equalSpace =
        totalWords > 0
          ? Math.floor((maxWidth - countWithOutSpace) / totalWords)
          : 0;
      //   console.log("equalSpace", equalSpace);
      let extraSpace =
        totalWords > 0
          ? (maxWidth - countWithOutSpace) % totalWords
          : maxWidth - countWithOutSpace;
      //   console.log("extraSpace", extraSpace);
      //   console.log("---------");
      let line = "";
      for (let j = start; j <= preIndex; j++) {
        line += words[j];
        if (start == preIndex) {
          line += " ".repeat(extraSpace);
          extraSpace = 0;
        } else if (j < preIndex) {
          line += " ".repeat(equalSpace);
          if (extraSpace > 0) {
            line += " ";
            extraSpace--;
          }
        }
      }
      ans.push(line);
      start = i;
      countWithSpace = words[i].length + 1;
      countWithOutSpace = words[i].length;
    }
  }
  let lastLine = "";
  for (let i = start; i < words.length; i++) {
    lastLine += words[i];
    if (i < words.length - 1) {
      lastLine += " ";
    }
  }
  lastLine += " ".repeat(maxWidth - lastLine.length);
  ans.push(lastLine);
  return ans;
};
// {
//   let words = ["Science", "is", "what", "we", "understand", "well", "enough"],
//     maxWidth = 20;
//   let res = fullJustify(words, maxWidth);

//   for (let a of res) {
//     console.log("a", a, a.length);
//   }
//   return;
// }


const testCases = [
  {
    name: "Standard example",
    words: ["This", "is", "an", "example", "of", "text", "justification."],
    maxWidth: 16,
    expected: [
      "This    is    an",
      "example  of text",
      "justification.  "
    ]
  },
  {
    name: "Uneven distribution",
    words: ["What", "must", "be", "acknowledgment", "shall", "be"],
    maxWidth: 16,
    expected: [
      "What   must   be",
      "acknowledgment  ",
      "shall be        "
    ]
  },
  {
    name: "Science example",
    words: ["Science", "is", "what", "we", "understand", "well", "enough"],
    maxWidth: 20,
    expected: [
      "Science  is  what we",
      "understand      well",
      "enough              "
    ]
  },
  {
    name: "Single word exact width",
    words: ["Hello"],
    maxWidth: 5,
    expected: ["Hello"]
  },
  {
    name: "Single word padded",
    words: ["Hello"],
    maxWidth: 10,
    expected: ["Hello     "]
  },
  {
    name: "One-character words",
    words: ["a", "b", "c", "d", "e"],
    maxWidth: 3,
    expected: ["a b", "c d", "e  "]
  },
  {
    name: "Exact-width packing",
    words: ["ab", "cd", "ef"],
    maxWidth: 6,
    expected: ["ab  cd", "ef    "]
  },
  {
    name: "Each word fills its own line",
    words: ["abcdefgh", "ijklmnop", "qrstuvwx"],
    maxWidth: 8,
    expected: ["abcdefgh", "ijklmnop", "qrstuvwx"]
  },
  {
    name: "Last line has multiple words",
    words: ["a", "b", "c", "d", "e", "f"],
    maxWidth: 5,
    expected: ["a b c", "d e f"]
  },
  {
    name: "Multiple gaps on last line",
    words: ["a", "bb", "c", "dd"],
    maxWidth: 10,
    expected: ["a bb c dd "]
  },
  {
    name: "Word length equals maxWidth",
    words: ["abcdefgh", "x", "y"],
    maxWidth: 8,
    expected: ["abcdefgh", "x y     "]
  },
  {
    name: "Minimum width",
    words: ["a", "b", "c"],
    maxWidth: 1,
    expected: ["a", "b", "c"]
  }
];

let passed = 0;
let failed = 0;

for (const test of testCases) {
  const actual = fullJustify(test.words, test.maxWidth);

  const outputMatches =
    JSON.stringify(actual) === JSON.stringify(test.expected);

  const allLinesHaveCorrectWidth =
    actual.every(line => line.length === test.maxWidth);

  const success = outputMatches && allLinesHaveCorrectWidth;

  console.log(
    `${success ? "PASS" : "FAIL"}: ${test.name}`
  );

  if (!success) {
    console.log("Expected:", JSON.stringify(test.expected));
    console.log("Actual:  ", JSON.stringify(actual));
    console.log(
      "Line widths:",
      actual.map(line => line.length)
    );
    failed++;
  } else {
    passed++;
  }
}

console.log(`\nTotal: ${testCases.length}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

