// Maria plays college basketball and wants to go pro. Each season she maintains a record of her play. She tabulates the number of times she breaks her season record for most points and least points in a game. Points scored in the first game establish her record for the season, and she begins counting from there.

function breakingRecords(scores) {
    let hCount=0, lCount=0;
    let high=scores[0], low=scores[0];
    
    if(scores.length > 1){
    
        for(let i=0; i<scores.length; i++){
            if(high < scores[i]){
                high = scores[i];
                hCount++;
            }
            else if(low > scores[i]){
                low = scores[i];
                lCount++;  
            }
        }
    }
    return [hCount, lCount];
}