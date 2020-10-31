function solution(participant, completion) {
    participant.sort();
    completion.sort();
    for (var index = 0; index <completion.length; index ++) {
        if (completion[index] !== participant[index]) {
           break;
        } 
    };
    return participant[index];
}

module.exports = solution;
