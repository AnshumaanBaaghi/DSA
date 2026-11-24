// let coins = [[0,1,-1],[1,-2,3],[2,-3,4]];
// let coins = [[10,10,10],[10,10,10]]
let coins =[[-7,12,12,13],[-6,19,19,-6],[9,-2,-10,16],[-4,14,-10,-9]]
// let coins = [[2,4],[20,-10]]


// const getMaximumAmount = (coins, row, col, currectVal, skipped) => {
// // console.log("skipped:", skipped);
// // console.log("currectVal:", currectVal);
// // console.log("row, col:", row, col);
// // console.log('-----------------');

//     if(row > coins.length - 1 || col > coins[0].length - 1){
//         return currectVal;
//     }

//     currectVal += coins[row][col];

//     let max = Math.max(getMaximumAmount(coins, row + 1, col, currectVal, skipped), getMaximumAmount(coins, row, col + 1, currectVal, skipped));
//     if(skipped > 0 && coins[row][col] < 0){
//         max = Math.max(max, getMaximumAmount(coins, row + 1, col, currectVal - coins[row][col], skipped - 1), getMaximumAmount(coins, row, col + 1, currectVal - coins[row][col], skipped - 1));
//     }
    
//     return max;
// }

let dp = new Array(coins.length)
for(let i = 0; i < coins.length; i++){
    dp[i] = new Array(coins[0].length)
    for(let j = 0; j < coins[0].length; j++){
        dp[i][j] = new Array(2).fill(-1)
    }
}

console.log("🔍 ~  ~ DSA/MaximumAmountOfMoneyRobotCanEarn.js:35 ~ dp:", dp);
const getMaximumAmount = (coins, row, col, currectVal, skipped) => {
    if(row > coins.length - 1 || col > coins[0].length - 1){
        return -Infinity;
    }
    if(row === coins.length - 1 && col === coins[0].length - 1){
        if(skipped > 0 && coins[row][col] < 0){
            return currectVal;
        }
        return currectVal + coins[row][col];
    }

    currectVal += coins[row][col];

    let max = Math.max(getMaximumAmount(coins, row + 1, col, currectVal, skipped), getMaximumAmount(coins, row, col + 1, currectVal, skipped));
    if(skipped > 0 && coins[row][col] < 0){
        max = Math.max(max, getMaximumAmount(coins, row + 1, col, currectVal - coins[row][col], skipped - 1), getMaximumAmount(coins, row, col + 1, currectVal - coins[row][col], skipped - 1));
    }
    
    return max;
}


var maximumAmount = function(coins) {
    let max = getMaximumAmount(coins, 0, 0, 0, 2);
    console.log(max);
    
};

maximumAmount(coins)

