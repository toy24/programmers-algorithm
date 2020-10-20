function solution(arr) {
    var answer = [];
    if (arr.length === 1) {
        return [-1];
    }
    var smallestValueIndex = 0;
    
    for (var i = 1; i < arr.length; i++) {
        if (arr[i] < arr[smallestValueIndex]) {
            smallestValueIndex = i;
        }
    }
     arr.splice(smallestValueIndex, 1)
    
    return arr;
}

module.exports = solution;