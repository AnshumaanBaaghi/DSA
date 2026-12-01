const startTime = performance.now();

/*
const shortestPossiblePath = (grid, rowCount, colCount, k, row, col, dp) => {
    if(row < 0 || col < 0 || row >= rowCount || col >= colCount || grid[row][col] == 2) return Infinity;

    if(row == rowCount-1 && col == colCount-1) return 0;

    if(!isNaN(dp[row][col][k])) return dp[row][col][k];
    // remove if any
    if(grid[row][col] == 1){
        if(k<=0) return Infinity
        grid[row][col] = 2
        let leftPath = shortestPossiblePath(grid, rowCount, colCount, k-1, row, col-1, dp)
        let rightPath = shortestPossiblePath(grid, rowCount, colCount, k-1, row, col+1, dp)
        let topPath = shortestPossiblePath(grid, rowCount, colCount, k-1, row-1, col, dp)
        let bottomPath = shortestPossiblePath(grid, rowCount, colCount, k-1, row+1, col, dp)
        grid[row][col] = 1
        let min = Math.min(leftPath, rightPath, topPath, bottomPath) + 1;
        if(min != Infinity) dp[row][col][k] = min
        return min
    }else{
        grid[row][col] = 2
        let leftPath = shortestPossiblePath(grid, rowCount, colCount, k, row, col-1, dp)
        let rightPath = shortestPossiblePath(grid, rowCount, colCount, k, row, col+1, dp)
        let topPath = shortestPossiblePath(grid, rowCount, colCount, k, row-1, col, dp)
        let bottomPath = shortestPossiblePath(grid, rowCount, colCount, k, row+1, col, dp)
        grid[row][col] = 0
        let min = Math.min(leftPath, rightPath, topPath, bottomPath) + 1;
        if(min != Infinity) dp[row][col][k] = min
        return min
    }
}


var shortestPath = function(grid, k) {
    let dp = new Array(grid.length).fill(null).map(()=> new Array(grid[0].length).fill(null).map(()=>({})))
    let ans = shortestPossiblePath(grid, grid.length, grid[0].length,k, 0, 0, dp);
    return ans == Infinity ? -1 : ans;
};
*/

//  new approach 

var shortestPath = function(grid, k) {
    let traversedBlocks = new Array(grid.length).fill(null).map(()=> new Array(grid[0].length).fill(-1))
    const rowCount = grid.length
    const colCount = grid[0].length
    const q = [[0,0,0,k]];
    let pointer = 0;
    let min = Infinity
    while(pointer < q.length){
        let [row,col,blocksCount, remaingk] = q[pointer++];
        // if(remaingk < )
        if(row == rowCount-1 && col == colCount-1){
            if(min > blocksCount) min = blocksCount
            continue;   
        }
        if(traversedBlocks[row][col] >= remaingk) continue
        traversedBlocks[row][col] = remaingk;
        // right
        if(col+1 < colCount){
            if(grid[row][col+1] ==1 && remaingk>0){
                q.push([row,col+1,blocksCount+1,remaingk-1])
            }else if(grid[row][col+1] ==0){
                q.push([row,col+1,blocksCount+1,remaingk])
            }
        }
        // left
        if(col-1 >= 0){
            if(grid[row][col-1] ==1 && remaingk>0){
                q.push([row,col-1,blocksCount+1,remaingk-1])
            }else if(grid[row][col-1] ==0){
                q.push([row,col-1,blocksCount+1,remaingk])
            }
        }
        // bottom
        if(row+1 < rowCount){
            if(grid[row+1][col] ==1 && remaingk>0){
                q.push([row+1,col,blocksCount+1,remaingk-1])
            }else if(grid[row+1][col] ==0){
                q.push([row+1,col,blocksCount+1,remaingk])
            }
        }
        // top
        if(row-1 >= 0){
            if(grid[row-1][col] ==1 && remaingk>0){
                q.push([row-1,col,blocksCount+1,remaingk-1])
            }else if(grid[row-1][col] ==0){
                q.push([row-1,col,blocksCount+1,remaingk])
            }
        }
        
    } 
    return min == Infinity ? -1 : min;
};
// const grid = [[0,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,0,1],[0,1,0,0]], k = 18
// const grid = [[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k = 1
// const  grid = [[0,1,1],[1,1,1],[1,0,0]], k = 1
// const grid = [[0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1,0],[0,1,0,0,0,0,0,0,0,0],[0,1,0,1,1,1,1,1,1,1],[0,1,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1,0],[0,1,0,0,0,0,0,0,0,0],[0,1,0,1,1,1,1,1,1,1],[0,1,0,1,1,1,1,0,0,0],[0,1,0,0,0,0,0,0,1,0],[0,1,1,1,1,1,1,0,1,0],[0,0,0,0,0,0,0,0,1,0]], k =1
const grid = [[0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,1,1,1,1,1,0,0,0,1,1],[1,1,1,1,1,0,0,1,0,0,1,1,0,1,0,1,1,0,1,0,0,1,0,0,1,0,1,1,1,0,1,0,0,0],[1,0,0,1,0,0,1,0,0,1,0,0,1,1,1,0,0,1,0,1,1,1,1,0,0,0,0,0,0,1,1,1,0,0],[0,0,1,0,0,1,0,1,0,0,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,0,0,1,0,0,1,1,0,0],[1,1,0,0,0,1,1,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],[0,1,0,1,0,0,0,1,0,1,1,1,0,0,1,0,1,1,0,0,0,0,0,0,1,1,1,1,0,0,0,0,1,1],[0,0,0,0,0,0,0,0,0,1,1,0,0,1,0,1,1,0,1,1,1,0,0,1,1,1,1,1,0,1,0,0,1,0],[1,0,0,1,0,0,0,0,1,1,0,0,1,0,1,0,0,0,0,1,0,1,1,0,0,1,0,0,1,0,0,1,0,1],[1,1,1,0,0,1,0,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,0,0,1,0,0,0,1,0,0,1,0]], k = 283
// const grid = [
//     [0, 1, 0, 0],
//     [1, 1, 0, 0],
//     [0, 0, 0, 1],
//     [1, 0, 1, 0],
//     [0, 0, 0, 0]
// ];

// const k = 1;
console.log(shortestPath(grid,k))

console.log(`Execution Time: ${(performance.now() - startTime).toFixed(4)} ms`);