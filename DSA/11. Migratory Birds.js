// Given an array of bird sightings where every element represents a bird type id, determine the id of the most frequently sighted type. If more than 1 type has been spotted that maximum amount, return the smallest of their ids.

function migratoryBirds(arr) {
    let counts = {};
    let maxFreq = 0;
    let resultId = Infinity;

    for (let i = 0; i < arr.length; i++) {
        let id = arr[i];
        
        counts[id] = (counts[id] || 0) + 1;

        if (counts[id] > maxFreq) {
            maxFreq = counts[id];
            resultId = id;
        } else if (counts[id] === maxFreq) {
            if (id < resultId) {
                resultId = id;
            }
        }
    }
    return resultId;
}