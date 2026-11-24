
const calMaxProfit = (k,prices, i, hasPurchased, purchaseTime, dp ) =>{
    if(i >= prices.length || (purchaseTime >= k && !hasPurchased)) return 0;
    if(dp[i][hasPurchased?1:0][purchaseTime]!==undefined) return dp[i][hasPurchased?1:0][purchaseTime];

    let profit1 = 0;
    if(hasPurchased){
        profit1 = prices[i] + calMaxProfit(k,prices, i+1,false,purchaseTime, dp)
    }

    let profit2 = 0;
    if(!hasPurchased && (purchaseTime<k)){
        profit2 = -prices[i] + calMaxProfit(k,prices, i+1,true,purchaseTime+1, dp)
    }
    let profit3 =  calMaxProfit(k,prices, i+1,hasPurchased,purchaseTime, dp)

    let maxP = Math.max(profit1, profit2, profit3)
    dp[i][hasPurchased?1:0][purchaseTime] = maxP
    return maxP
}

var maxProfit = function(k, prices) {
    const dp = Array(prices.length).fill(0).map(()=>Array(2).fill(0).map(()=>Array(k+1).fill(undefined)));

    let res = calMaxProfit(k,prices, 0, false, 0, dp);
    return res;
};
{
  let  k= 2, prices=[3, 2, 6, 5, 0, 3]
  maxProfit(k,prices)
  return;
}


const testCases = [
  { k: 2, prices: [2, 4, 1], expected: 2 },
  { k: 2, prices: [3, 2, 6, 5, 0, 3], expected: 7 },
  { k: 1, prices: [7, 1, 5, 3, 6, 4], expected: 5 },
  { k: 2, prices: [1, 2, 3, 4, 5], expected: 4 },
  { k: 2, prices: [7, 6, 4, 3, 1], expected: 0 },
  { k: 3, prices: [1, 3, 2, 8, 4, 9], expected: 13 },
  { k: 1, prices: [1, 2, 4, 2, 5, 7, 2, 4, 9, 0], expected: 8 },
  { k: 2, prices: [2, 1, 2, 0, 1], expected: 2 },
  { k: 0, prices: [1, 5, 3, 8, 4], expected: 0 },
  { k: 2, prices: [5], expected: 0 },
  { k: 2, prices: [], expected: 0 },
  { k: 2, prices: [3, 3, 3, 3, 3], expected: 0 },
  { k: 1, prices: [2, 4, 1], expected: 2 },
  { k: 5, prices: [1, 2, 3, 4, 5, 6], expected: 5 },
  { k: 2, prices: [3, 3, 5, 0, 0, 3, 1, 4], expected: 6 },
  { k: 2, prices: [1, 5, 2, 8, 3, 10], expected: 14 },
  { k: 3, prices: [5, 4, 3, 2, 1], expected: 0 },
  { k: 2, prices: [1, 10, 1, 10, 1, 10], expected: 18 },
  { k: 1, prices: [3, 8, 5, 1, 7, 8], expected: 7 },
  { k: 2, prices: [2, 4, 1, 7], expected: 8 },
  { k: 1, prices: [2, 1, 4, 5, 2, 9, 7], expected: 8 },
  { k: 2, prices: [2, 1, 4, 5, 2, 9, 7], expected: 11 },
  { k: 3, prices: [2, 1, 4, 5, 2, 9, 7], expected: 11 },
  { k: 1, prices: [1, 3, 2, 10, 4, 12], expected: 11 },
  { k: 2, prices: [1, 3, 2, 10, 4, 12], expected: 17 },
  { k: 4, prices: [1, 3, 2, 10, 4, 12], expected: 18 },
  { k: 2, prices: [8, 6, 5, 4, 3, 2, 1], expected: 0 },
  { k: 3, prices: [1, 7, 2, 8, 3, 9, 4, 10], expected: 19 },
  { k: 2, prices: [1, 7, 2, 8, 3, 9, 4, 10], expected: 14 },
  { k: 1, prices: [1, 7, 2, 8, 3, 9, 4, 10], expected: 9 },
  { k: 2, prices: [5, 4, 6, 2, 7, 1, 8], expected: 12 },
  { k: 3, prices: [5, 4, 6, 2, 7, 1, 8], expected: 14 },
  { k: 1, prices: [5, 4, 6, 2, 7, 1, 8], expected: 7 },
  { k: 2, prices: [2, 3, 1, 4, 5, 0, 6], expected: 10 },
  { k: 3, prices: [2, 3, 1, 4, 5, 0, 6], expected: 11 },
  { k: 1, prices: [2, 3, 1, 4, 5, 0, 6], expected: 6 },
  { k: 2, prices: [1, 10, 2, 9, 3, 8, 4, 7], expected: 16 },
  { k: 3, prices: [1, 10, 2, 9, 3, 8, 4, 7], expected: 21 },
  { k: 4, prices: [1, 10, 2, 9, 3, 8, 4, 7], expected: 24 },
  { k: 2, prices: [7, 1, 5, 3, 6, 4, 8, 2, 9], expected: 14 },
  { k: 7, prices: [48,12,60,93,97,42,25,64,17,56,85,93,9,48,52,42,58,85,81,84,69,36,1,54,23,15,72,15,11,94], expected: 469 }
];

testCases.forEach(({ k, prices, expected }, index) => {
  const actual = maxProfit(k, prices);
  const passed = actual === expected;
// if(!passed){

  console.log(
    `${passed ? "✅ PASS" : "❌ FAIL"} Test ${index + 1}:`,
    `k=${k}, prices=[${prices}]`,
    `Expected=${expected}, Actual=${actual}`
  );
// }
});
