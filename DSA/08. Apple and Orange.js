// Sam's house has an apple tree and an orange tree that yield an abundance of fruit. Using the information given below,
// determine the number of apples and oranges that land on Sam's house.
// In the diagram below: The red region denotes the house, where is the start point s, and is the endpoint t.
// The apple tree is to the left of the house, and the orange tree is to its right.Assume the trees are located on a single point,
// where the apple tree is at point a, and the orange tree is at point b,
// 
// When a fruit falls from its tree, it lands d units of distance from its tree of origin along the x-axis.
// A negative value of d means the fruit fell d units to the tree's left, and a positive value of d means it falls d units to the tree's right.


function countApplesAndOranges(s, t, a, b, apples, oranges) {
    
    let aCount = 0;
    let oCount = 0;
    
    for(let i=0; i<apples.length; i++){
        if(a+apples[i] >= s && a+apples[i] <= t){
            aCount++;
        }
    }
    for(let i=0; i<oranges.length; i++){
        if(b+oranges[i] >= s && b+oranges[i] <= t){
            oCount++;
        }
    }
    console.log(`${aCount}\n${oCount}`);
}