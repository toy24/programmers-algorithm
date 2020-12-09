function solution(progresses, speeds) {
    var answer = [];
    while(progresses.length > 0) {
        var temp = 0;
        progresses = progresses.map(function (num, idx) {
          return num + speeds[idx];
        });
        while (progresses[0] >= 100) {
            progresses.shift();
            speeds.shift();
            temp++;
        }
        if (temp > 0) {
          answer.push(temp);
        }
    }
    return answer;
}
module.exports = solution;