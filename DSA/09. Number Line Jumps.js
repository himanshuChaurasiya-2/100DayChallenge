// You are choreographing a circus show with various animals. For one act, you are given two kangaroos on a number line ready to jump in the positive direction (i.e., toward positive infinity).
// The first kangaroo starts at x1 location and moves at a rate of v1 meters per jump.
// The second kangaroo starts at x2 location and moves at a rate of v2 meters per jump.
// You have to figure out a way to get both kangaroos at the same location at the same time as part of the show. If it is possible, return YES, otherwise return NO.


function kangaroo(x1, v1, x2, v2) {
    
    let fPosition, bPosition, fMoves, bMoves;
    
    if( x1 > x2){
         fPosition = x1, fMoves = v1;
         bPosition = x2, bMoves = v2;
    }else if(x1 < x2){
        fPosition = x2, fMoves = v2;
        bPosition = x1, bMoves = v1;
    }else{
        return "YES"
    }
    
    if (bMoves <= fMoves) {
        return "NO";
    }
    
    while(bPosition < fPosition){
        bPosition = bPosition + bMoves;
        fPosition = fPosition + fMoves;
        if(fPosition === bPosition){
            return "YES";
        }
    }
    return "NO";
}