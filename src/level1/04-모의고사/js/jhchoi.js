function solution(answers) {
    var answer = [];
    
    var count = [0, 0, 0]
    var person = [
        [1,2,3,4,5],
        [2,1,2,3,2,4,2,5],
        [3,3,1,1,2,2,4,4,5,5]
    ]

    for (var index = 0; index < answers.length; index++) {
        for (var person_number = 0; person_number < person.length; person_number++) {
            if (answers[index] === person[person_number][index % person[person_number].length]) {
                count[person_number]+= 1;
            }
        }
         
    }
    var max = Math.max.apply(null, count);
    for (var i = 0; i < count.length; i++) {
        if (max === count[i]) {
            answer.push(i + 1);
        }
    }
    
    return answer;
}

module.exports = solution;