function solution(s){
    s = s.toLowerCase();
    var compare = 0;
    for (var i = 0; i < s.length; i++) {
        if (s[i] === 'p') {
            compare +=1;   
        } else if (s[i] === 'y') {
            compare -=1;
        }
    }

    return (compare === 0);
}

module.exports = solution;