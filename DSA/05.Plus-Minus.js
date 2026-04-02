// Given an array of integers, calculate the ratios of its elements that are positive, negative and zero.
// Print the decimal value of each fraction on a new line with 6 places after the decimal.

function plusMinus(arr) {
    
    let n = arr.length;
    
    if(n === 0) return -1;
    
    let plus = 0, zero = 0, minus = 0;
    
    for(let i=0; i<n; i++){
        arr[i] > 0 ? plus++ : arr[i] < 0 ? minus++ : zero++;
    }
    
    console.log((plus/n).toFixed(6));
    console.log((minus/n).toFixed(6));
    console.log((zero/n).toFixed(6));
}

