// Given a square matrix, calculate the absolute difference between the sums of its diagonals.

function diagonalDifference(arr) {
    
    if(arr.length < 1) return -1;
    
    let leftSum = 0,rightSum = 0;
    let n = arr.length;
    
    for(let i=0; i<n; i++){
        rightSum = rightSum + arr[i][i];
        leftSum = leftSum + arr[i][n-1-i];
    }
    
    let minus = rightSum - leftSum;
    return Math.abs(minus);

}