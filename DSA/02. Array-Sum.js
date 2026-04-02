// Given an array of integers, find the sum of its elements.

function simpleArraySum(ar) {
    
    if(ar.length < 1) return -1;
    
    let sum = 0;
    
    for(let i=0; i<ar.length; i++){
        sum = sum + ar[i];
    }
    
    return sum;

}