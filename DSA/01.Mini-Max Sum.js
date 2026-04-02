// Given five positive integers,find the minimum and maximum values that can be calculated by summing exactly four of the five integers.
// Then print the respective minimum and maximum values as a single line of two space-separated long integers.

// Sample Input
// 1 2 3 4 5
// Sample Output
// 10 14

function miniMaxSum(arr) {
    let sum = 0;
    
    let min = arr[0];
    let max = arr[0];
    
    for(let i=0; i<arr.length; i++){
        let current = arr[i];
        
        sum += current;
        
        if(current < min) min = current;
        if(current > max) max = current;
    }
        const minSum = sum - max;
        const maxSum = sum - min;
        
        console.log(minSum + " " + maxSum);
}