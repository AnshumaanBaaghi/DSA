var maxSlidingWindow = function(nums, k) {
    let queue = [];
    let result = [];
    let countObj = {};
    for(let i=0;i<k;i++){
        countObj[nums[i]] = (countObj[nums[i]] || 0) + 1;
        if(queue[0]<nums[i]){
            queue = [nums[i]]
        }else if(queue[queue.length-1]>nums[i]){
            queue.push(nums[i])
        }else{
            while(queue[queue.length-1]<nums[i]){
                queue.pop()
            }
            if(queue[queue.length-1]!=nums[i]){
                queue.push(nums[i])
            }
        }
    }
    result.push(queue[0])

    let left = 0; 

    for(let i =k;i<nums.length;i++){
        countObj[nums[i]] = (countObj[nums[i]] || 0) + 1;
        if(queue[0]<nums[i]){
            queue = [nums[i]]
        } else if(queue[queue.length-1]>nums[i]){
            queue.push(nums[i])
        } else{
            while(queue[queue.length-1]<nums[i]){
                queue.pop()
            }
            if(queue[queue.length-1]!=nums[i]){
                queue.push(nums[i])
            }
        }

        countObj[nums[left]] -= 1;
        if(!countObj[nums[left]]){
            if(queue[0] == nums[left]){
                queue.shift()
            }
            delete countObj[nums[left]]
        }
        left++
        result.push(queue[0])
    }
    return result
};

// {
//         let nums = [1, 0, 1, 0, 0, -1],k = 2;
//         console.log('maxSlidingWindow(nums, k)', maxSlidingWindow(nums, k))
//         return
// }
const testCases = [
    // 1. Standard example
    {
        nums: [1, 3, -1, -3, 5, 3, 6, 7],
        k: 3,
        expected: [3, 3, 5, 5, 6, 7]
    },

    // 2. Increasing array
    {
        nums: [1, 2, 3, 4, 5],
        k: 2,
        expected: [2, 3, 4, 5]
    },

    // 3. Decreasing array
    {
        nums: [5, 4, 3, 2, 1],
        k: 3,
        expected: [5, 4, 3]
    },

    // 4. All elements equal
    {
        nums: [7, 7, 7, 7, 7],
        k: 2,
        expected: [7, 7, 7, 7]
    },

    // 5. Window covers entire array
    {
        nums: [1, 2, 3, 4, 5],
        k: 5,
        expected: [5]
    },

    // 6. Single element
    {
        nums: [10],
        k: 1,
        expected: [10]
    },

    // 7. Window size one
    {
        nums: [4, -2],
        k: 1,
        expected: [4, -2]
    },

    // 8. Negative numbers
    {
        nums: [-5, -3, -8, -1, -6],
        k: 2,
        expected: [-3, -3, -1, -1]
    },

    // 9. All zeros
    {
        nums: [0, 0, 0, 0, 0],
        k: 3,
        expected: [0, 0, 0]
    },

    // 10. Extreme values within constraints
    {
        nums: [10000, -10000, 9999, -9999],
        k: 2,
        expected: [10000, 9999, 9999]
    },

    // 11. Mixed values
    {
        nums: [1, 3, 1, 2, 0, 5],
        k: 3,
        expected: [3, 3, 2, 5]
    },

    // 12. Strictly decreasing, larger window
    {
        nums: [9, 8, 7, 6, 5, 4, 3, 2, 1],
        k: 4,
        expected: [9, 8, 7, 6, 5, 4]
    },

    // 13. Maximum leaves the window
    {
        nums: [1, 100, 2, 3, 4, 5, 6],
        k: 3,
        expected: [100, 100, 4, 5, 6]
    },

    // 14. Repeated maximums
    {
        nums: [4, 4, 1, 1, 4, 4, 1],
        k: 3,
        expected: [4, 4, 4, 4, 4]
    },

    // 15. Alternating zeros and negative numbers
    {
        nums: [-1, 0, -1, 0, -1, 0, -1],
        k: 4,
        expected: [0, 0, 0, 0]
    },

    // 16. Maximum changes across windows
    {
        nums: [2, 1, 5, 3, 4, 8, 6, 7, 9, 0],
        k: 5,
        expected: [5, 8, 8, 8, 9, 9]
    },

    // 17. Window size one
    {
        nums: [1, 3, 2, 5, 4, 7, 6, 9, 8, 10],
        k: 1,
        expected: [1, 3, 2, 5, 4, 7, 6, 9, 8, 10]
    },

    // 18. Alternating high and low values
    {
        nums: [10, 1, 10, 1, 10, 1, 10, 1],
        k: 7,
        expected: [10, 10]
    },

    // 19. All negative, repeated maximum
    {
        nums: [-10, -5, -2, -8, -1, -7, -3, -9],
        k: 5,
        expected: [-1, -1, -1, -1]
    },

    // 20. Multiple repeated values
    {
        nums: [3, 3, 2, 1, 1, 2, 3, 3, 4, 4, 2],
        k: 6,
        expected: [3, 3, 3, 4, 4, 4]
    },

    // 21. Two elements, full window
    {
        nums: [-10000, 10000],
        k: 2,
        expected: [10000]
    },

    // 22. All negative, increasing
    {
        nums: [-9, -7, -5, -3, -1],
        k: 3,
        expected: [-5, -3, -1]
    },

    // 23. All negative, decreasing
    {
        nums: [-1, -3, -5, -7, -9],
        k: 3,
        expected: [-1, -3, -5]
    },

    // 24. Alternating extreme values
    {
        nums: [10000, -10000, 10000, -10000, 10000],
        k: 2,
        expected: [10000, 10000, 10000, 10000]
    },

    // 25. Increasing array, window size four
    {
        nums: [1, 2, 3, 4, 5, 6],
        k: 4,
        expected: [4, 5, 6]
    },

    // 26. Decreasing array, window size three
    {
        nums: [9, 8, 7, 6, 5, 4],
        k: 3,
        expected: [9, 8, 7, 6]
    },

    // 27. Duplicate maximums at window boundaries
    {
        nums: [5, 1, 5, 1, 5, 1, 5],
        k: 3,
        expected: [5, 5, 5, 5, 5]
    },

    // 28. Window size one, mixed values
    {
        nums: [-8, 0, 6, -2, 10, -10],
        k: 1,
        expected: [-8, 0, 6, -2, 10, -10]
    },

    // 29. Window size equals array length
    {
        nums: [2, 9, -1, 7, 4, 3],
        k: 6,
        expected: [9]
    },

    // 30. Repeated maximum values
    {
        nums: [1, 8, 8, 2, 8, 3, 8, 1],
        k: 4,
        expected: [8, 8, 8, 8, 8]
    },

    // 31. Zeros mixed with negative values
    {
        nums: [-3, 0, -2, 0, -5, 0],
        k: 2,
        expected: [0, 0, 0, 0, 0]
    },

    // 32. Large positive and negative values
    {
        nums: [10000, -10000, 9999, -9999, 0],
        k: 3,
        expected: [10000, 9999, 9999]
    },

    // 33. Window size two with duplicates
    {
        nums: [4, 4, 4, 2, 2, 4, 4],
        k: 2,
        expected: [4, 4, 4, 2, 4, 4]
    },

    // 34. Window size near array length
    {
        nums: [1, 7, 2, 9, 3, 8, 4],
        k: 6,
        expected: [9, 9]
    },

    // 35. Maximum moves out of the window
    {
        nums: [10, 1, 2, 3, 4, 5, 6],
        k: 3,
        expected: [10, 3, 4, 5, 6]
    },

    // 36. Several equal values around the maximum
    {
        nums: [2, 6, 6, 6, 1, 6, 6, 2],
        k: 3,
        expected: [6, 6, 6, 6, 6, 6]
    },

    // 37. All zeros, window size one
    {
        nums: [0, 0, 0, 0],
        k: 1,
        expected: [0, 0, 0, 0]
    },

    // 38. Single negative element
    {
        nums: [-10000],
        k: 1,
        expected: [-10000]
    },

    // 39. Maximum in the middle
    {
        nums: [1, 2, 10, 2, 1, 3, 4],
        k: 3,
        expected: [10, 10, 10, 3, 4]
    },

    // 40. Alternating positive and negative
    {
        nums: [-1, 2, -3, 4, -5, 6, -7],
        k: 4,
        expected: [4, 4, 6, 6]
    },

    // 41. Window size two, strictly decreasing
    {
        nums: [10, 8, 6, 4, 2, 0],
        k: 2,
        expected: [10, 8, 6, 4, 2]
    },

    // 42. Window size two, strictly increasing
    {
        nums: [-10, -8, -6, -4, -2, 0],
        k: 2,
        expected: [-8, -6, -4, -2, 0]
    },

    // 43. Negative values with repeated maximums
    {
        nums: [-5, -2, -2, -7, -1, -1, -8],
        k: 3,
        expected: [-2, -2, -1, -1, -1]
    },

    // 44. Maximum appears at the last index
    {
        nums: [3, 1, 4, 2, 5, 0, 10],
        k: 4,
        expected: [4, 5, 5, 10]
    },

    // 45. Large window with changing maximums
    {
        nums: [8, 3, 7, 2, 9, 1, 6, 4, 10],
        k: 6,
        expected: [9, 9, 9, 10]
    },

    // 46. All values at the lower constraint
    {
        nums: [-10000, -10000, -10000, -10000],
        k: 3,
        expected: [-10000, -10000]
    },

    // 47. All values at the upper constraint
    {
        nums: [10000, 10000, 10000, 10000],
        k: 2,
        expected: [10000, 10000, 10000]
    },

    // 48. Maximum leaves after one shift
    {
        nums: [20, 3, 4, 5, 6, 7, 8, 9],
        k: 3,
        expected: [20, 5, 6, 7, 8, 9]
    },

    // 49. Repeating pattern
    {
        nums: [1, 5, 1, 5, 1, 5, 1, 5, 1],
        k: 4,
        expected: [5, 5, 5, 5, 5, 5]
    },

    // 50. Mixed values, window size five
    {
        nums: [-4, 7, 0, -2, 9, -1, 3, 8, -5, 6],
        k: 5,
        expected: [9, 9, 9, 9, 9, 8]
    },
    {
        nums: [0, 1, 0, 0, -1],
        k: 2,
        expected: [1, 1, 0, 0]
    },
    {
        nums: [1, 0, 1, 0, 0, -1],
        k: 2,
        expected: [1,1,1,0,0]
    },
];





let passed = 0;
let failed = 0;

for (let i = 0; i < testCases.length; i++) {
    const { nums, k, expected } = testCases[i];

    const actual = maxSlidingWindow(nums, k);

    const isEqual =
        JSON.stringify(actual) === JSON.stringify(expected);

    if (isEqual) {
        passed++;
        // console.log(`✅ Test ${i + 1}: PASS`);
    } else {
        failed++;
        console.log(`❌ Test ${i + 1}: FAIL`);
        console.log("nums:", nums);
        console.log("k:", k);
        console.log("Expected:", expected);
        console.log("Actual:  ", actual);
    }
}

console.log("\n========== TEST SUMMARY ==========");
console.log(`Total:  ${testCases.length}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);