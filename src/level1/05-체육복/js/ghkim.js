function solution(n, lost, reserve) {
    var sportWearCounts = Array(n).fill(1);
    reserve.forEach(element => {
        var lostIndex = lost.indexOf(element);
        if ( lostIndex  < 0) {
            sportWearCounts[element-1]++;
        } else {
            lost.splice(lostIndex, 1)
            
        }
    });
    var answer = n - lost.length;
    lost.forEach(element => {
        if(element > 1 && sportWearCounts[element-2] > 1) {
            sportWearCounts[element-2]--;
            answer++;
        } else if (element < n && sportWearCounts[element] >1 ) {
            sportWearCounts[element]--;
            answer++;
        }
    });
    return answer;
}

module.exports = solution;
