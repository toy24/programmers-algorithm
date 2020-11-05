function solution(N, stages) {
    var answer = [];
    var challenge = Array(N).fill(0);
    var success = [...challenge];

    stages.forEach(element => {
        for(var i=0; i<element-1; i++) {
            challenge[i]++;
            success[i]++;
        }
        if (i < N){
            challenge[i]++;
        }
    });


    challenge.forEach((x ,i)=> {
        answer.push({
            'stage' : i+1,
            'rate': 1 - success[i]/x
        })
    });
    
    return answer.sort((a,b) => b.rate - a.rate).map(a => a.stage);
}

module.exports = solution;