function solution(answers) {
    var answer = [];
    var students = [
        {
            number:1,
            count: 0,
            answer: [1, 2, 3, 4, 5]
        },
        {
            number:2,
            count: 0,
            answer: [2, 1, 2, 3, 2, 4, 2, 5]
        },
        {
            number:3,
            count: 0,
            answer: [3, 3, 1, 1, 2, 2, 4, 4, 5, 5]
        }
    ];

    answers.forEach((answer,answerIndex) => {
        students.forEach((student,studentIndex) => {
            if (answer === students[studentIndex].answer[answerIndex%student.answer.length]) {
                students[studentIndex].count++;
            }
        })
    });

    students.sort(function (a, b) { 
        return a.count < b.count ? 1 : a.count > b.count ? -1 : 0;  
    });

    students.sort();
    students.forEach(student => {
        if (students[0].count === student.count) {
            answer.push(student.number); 
        } else if (students[0].count < student.count) {
            answer = [];
            answer.push(student.number); 
        }   
    })

    return answer;
}

module.exports = solution;
