function solution(s) {
    var target = s.length/2 === Math.ceil(s.length/2) ? [Math.floor(s.length/2)-1,Math.ceil(s.length/2)] :  Math.floor(s.length/2); 
    s = s.split('');
    if (typeof(target) === 'number') {
        var answer = s[target];
    } else {
        var answer = [];
        target.forEach(element => {
            answer.push(s[element]); 
         });
         answer = answer.join('');
    }
    return answer;
}

module.exports = solution;
