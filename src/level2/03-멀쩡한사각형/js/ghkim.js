function solution(w, h) {
    var answer = 0;
    for (var i = 0; i < h; i++) {
        answer += Math.ceil(w*(i+1)/h) -  Math.floor(w*i/h);
    }
    return w*h - answer;
}

module.exports = solution;