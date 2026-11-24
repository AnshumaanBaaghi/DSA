// Failing cases like 4:  [4, 5, 6, 5, 1, 5, 7], 1 to 5 is not a pair but can hold water with other boundaries
/*
const calCurrentBlockWater = (row,col,el,leftRightPairs, frontBackPairs, heightMap) =>{
  for(let lr = 0; lr < leftRightPairs.length;lr++){
    if(leftRightPairs[lr][0] >= col) return 0;
    if(leftRightPairs[lr][0] < col && leftRightPairs[lr][1] > col){
      for(let fb = 0; fb < frontBackPairs.length;fb++){
        if(frontBackPairs[fb][0] >= row) break;
        if(frontBackPairs[fb][0] < row && frontBackPairs[fb][1] > row){
          let smallest = Infinity;
          // upperLoop/lowerLoop
          for(i=leftRightPairs[lr][0]+1;i<leftRightPairs[lr][1];i++){
            smallest =  Math.min(smallest, heightMap[frontBackPairs[fb][0]][i], heightMap[frontBackPairs[fb][1]][i])
          }
          // leftLoop/rightLoop
          for(i=frontBackPairs[fb][0]+1;i<frontBackPairs[fb][1];i++){
            smallest =  Math.min(smallest, heightMap[i][leftRightPairs[lr][0]], heightMap[i][leftRightPairs[lr][1]])
          }

          if(smallest>el){
            console.log('Smallest for', row, col, el-smallest)
            return smallest-el
          }
        }
      }
    }
  }
  return 0;
}


const findPairs = (arr) => {
  const stackLeftToRight = [];
  const stackRightToLeft = [];
  // const pairs = [];
  const parisSet = new Set();

  for(let i=0;i<arr.length;i++){
    let start = -1;
    while(stackLeftToRight.length && arr[stackLeftToRight[stackLeftToRight.length-1]] <= arr[i]){
      start = stackLeftToRight.pop()
    }
    stackLeftToRight.push(i);
    if(start != -1 && i-start != 1){
      // pairs.push([start,i])
      parisSet.add(`${start},${i}`)
    }
  }
  for(let i=arr.length-1;i>=0;i--){
    let end = -1;
    while(stackRightToLeft.length && arr[stackRightToLeft[stackRightToLeft.length-1]] <= arr[i]){
      end = stackRightToLeft.pop()
    }
    stackRightToLeft.push(i);
    if(end != -1 && end-i != 1){
      // pairs.push([i,end])
      parisSet.add(`${i},${end}`)
    }
  }
  const pairs = Array.from(parisSet).map((el)=>el.split(',').map(Number))
  pairs.sort((a,b)=> a[0]-b[0])
  return pairs
}

var trapRainWater = function(heightMap) {
  const leftRightPairs = [];
  const frontBackPairs = []

  // finding left/right paris
  for(let i=0;i<heightMap.length;i++){
    leftRightPairs.push(findPairs(heightMap[i]))
  }

  // finding front to back pairs
  for(let i=0;i<heightMap[0].length;i++){
    // const pairs = [];
    const parisSet = new Set();
    const stackFrontToBack = [];
    for(let j=0;j<heightMap.length;j++){
      let start = -1;
      while(stackFrontToBack.length && heightMap[stackFrontToBack[stackFrontToBack.length-1]][i] <= heightMap[j][i]){
        start = stackFrontToBack.pop()
      }
      stackFrontToBack.push(j);
      if(start != -1 && j-start != 1){
        // pairs.push([start,j])
        parisSet.add(`${start},${j}`)
      }
    }
    const stackBackToFront = [];
    for(let j=heightMap.length-1;j>=0;j--){
      let end = -1;
      while(stackBackToFront.length && heightMap[stackBackToFront[stackBackToFront.length-1]][i] <= heightMap[j][i]){
        end = stackBackToFront.pop()
      }
      stackBackToFront.push(j);
      if(end != -1 && end-j != 1){
        // pairs.push([j,end])
        parisSet.add(`${j},${end}`)
      }
    }
    const pairs = Array.from(parisSet).map((el)=>el.split(',').map(Number))
    pairs.sort((a,b)=> a[0]-b[0])
    frontBackPairs.push(pairs)
  }


  // finding max rain water on each block (from top view)
  let totalWater = 0;
  for(let row = 1; row<heightMap.length-1;row++){
    for(let col = 1; col<heightMap[0].length-1;col++){
      totalWater+= calCurrentBlockWater(row,col,heightMap[row][col],leftRightPairs[row], frontBackPairs[col], heightMap)
    }
  }
  return totalWater
};
// let heightMap = [
//   [1,4,3,1,3,2],
//   [3,2,1,3,2,4],
//   [2,3,3,2,3,1]
// ]
// let heightMap = [
//   [3,3,3,3,3],
//   [3,2,2,2,3],
//   [3,2,1,2,3],
//   [3,2,2,2,3],
//   [3,1,3,3,3]
// ]
let heightMap = [
  [7, 2, 7, 7, 7, 7, 7],
  [7, 6, 5, 4, 5, 6, 7],
  [7, 5, 1, 2, 1, 5, 7],
  [7, 6, 2, 1, 2, 3, 3],
  [7, 5, 1, 2, 1, 5, 7],
  [4, 5, 6, 5, 1, 5, 7],
  [7, 7, 7, 7, 7, 1, 7]
]
console.log(trapRainWater(heightMap))

 */


// Isme bhi edge case hai
/*
const calCurrentBlockWater = (row,col,el,leftRightPairs, frontBackPairs, heightMap) =>{
  let max = 0;
  for(let lr = 0; lr < leftRightPairs.length;lr++){
    if(leftRightPairs[lr][0] >= col) continue;
    if(leftRightPairs[lr][0] < col && leftRightPairs[lr][1] > col){
      for(let fb = 0; fb < frontBackPairs.length;fb++){
        if(frontBackPairs[fb][0] >= row) break;
        if(frontBackPairs[fb][0] < row && frontBackPairs[fb][1] > row){
          let smallest = Infinity;
          // upperLoop/lowerLoop
          for(i=leftRightPairs[lr][0]+1;i<leftRightPairs[lr][1];i++){
            smallest =  Math.min(smallest, heightMap[frontBackPairs[fb][0]][i], heightMap[frontBackPairs[fb][1]][i])
          }
          // leftLoop/rightLoop
          for(i=frontBackPairs[fb][0]+1;i<frontBackPairs[fb][1];i++){
            smallest =  Math.min(smallest, heightMap[i][leftRightPairs[lr][0]], heightMap[i][leftRightPairs[lr][1]])
          }

          if(smallest>el){
            // console.log('Smallest for', row, col, el-smallest)
            max = Math.max(max, smallest-el)
          }
        }
      }
    }
  }
  return max;
}

const findPair = (row,col,heightMap) => {
  let leftGreaterIndexes = [] //col
  let rightGreaterIndexes = [] //col
  let topGreaterIndexes = [] //row
  let bottomGreaterIndexes = [] //row

  // left 
  for(let i=0;i<col;i++){
    if(heightMap[row][i] > heightMap[row][col]) leftGreaterIndexes.push(i)
  }
  // right
  for(let i=heightMap[0].length-1;i>col;i--){
    if(heightMap[row][i] > heightMap[row][col]) rightGreaterIndexes.push(i)
  }
  // top 
  for(let i=0;i<row;i++){
    if(heightMap[i][col] > heightMap[row][col]) topGreaterIndexes.push(i)
  }
  // bottom 
  for(let i=heightMap[0].length-1;i>row;i--){
    if(heightMap[i][col] > heightMap[row][col]) bottomGreaterIndexes.push(i)
  }

  let leftRightPairs = []
  let frontBackPairs = []

  leftGreaterIndexes.forEach((start)=>{
    rightGreaterIndexes.forEach((end)=>{
      leftRightPairs.push([start,end])
    })
  })
  topGreaterIndexes.forEach((start)=>{
    bottomGreaterIndexes.forEach((end)=>{
      frontBackPairs.push([start,end])
    })
  })

  return {leftRightPairs, frontBackPairs}

}


var trapRainWater = function(heightMap) {
  // finding max rain water on each block (from top view)
  let totalWater = 0;
  for(let row = 1; row<heightMap.length-1;row++){
    for(let col = 1; col<heightMap[0].length-1;col++){
      const {leftRightPairs, frontBackPairs} = findPair(row,col,heightMap)
      totalWater+= calCurrentBlockWater(row,col,heightMap[row][col],leftRightPairs, frontBackPairs, heightMap)
    }
  }
  return totalWater
};
let heightMap = [
  [1,4,3,1,3,2],
  [3,2,1,3,2,4],
  [2,3,3,2,3,1]
]
// let heightMap = [
//   [3,3,3,3,3],
//   [3,2,2,2,3],
//   [3,2,1,2,3],
//   [3,2,2,2,3],
//   [3,1,3,3,3]
// ]
// let heightMap = [
//   [7, 2, 7, 7, 7, 7, 7],
//   [7, 6, 5, 4, 5, 6, 7],
//   [7, 5, 1, 2, 1, 5, 7],
//   [7, 6, 2, 1, 2, 3, 3],
//   [7, 5, 1, 2, 1, 5, 7],
//   [4, 5, 6, 5, 1, 5, 7],
//   [7, 7, 7, 7, 7, 1, 7]
// ]
console.log(trapRainWater(heightMap))

*/



