function solution(a, b) {
    var answer = 0;
    [a, b] = a - b < 0 ? [a, b] : [b, a];
    for(; a <= b; a++) {
        answer += a;
    }
    return answer;
}   