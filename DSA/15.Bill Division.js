// Two friends Anna and Brian, are deciding how to split the bill at a dinner. Each will only pay for the items they consume. Brian gets the check and calculates Anna's portion. You must determine if his calculation is correct.

// For example, assume the bill has the following prices: bill = [2,4,6] .Anna declines to eat item k=bill[2] which costs 6. If Brian calculates the bill correctly, Anna will pay . If he includes the cost of bill[2], he will calculate (2+4+6)/2. In the second case, he should refund 3 to Anna.

function bonAppetit(bill, k, b) {
    
    if(!b || !k || bill.length < 2) return -1;
    
    let sum = 0, split, value;
    
    for(let i=0; i<bill.length; i++){
        if(i != k){
            sum = sum + bill[i];
        }
    }
    split = sum/2;
    value = split === b ? "Bon Appetit" : b-split;
    
    console.log(value);
}