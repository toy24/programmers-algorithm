function solution(arr) {
    const arrayLength = arr.length;
    if (arrayLength === 1) {
        return [-1];
    }
    
    let lowestValue = arr[0]; // 최소값
    
    for (let i=0; i < arrayLength; i++) {
        if (lowestValue >= arr[i]) {
            lowestValue = arr[i];
        }
    }
    
    arr = arr.filter((value)=> {
        return lowestValue !== value;
    });
    
    return arr.length > 0 ? arr : [-1];
}

module.exports = solution