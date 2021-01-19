function solution(progresses, speeds) {
    let answer = [];
    let done = [];
    while (progresses.length > 0) {
        let pushBreaker = false;
        for (let i = 0; i < progresses.length; i++) {
            progresses[i] += speeds[i];
            
            if(i !== 0 && progresses[i-1] < 100) {
                pushBreaker = true
                continue;
            }

            if (progresses[i] >= 100 && pushBreaker === false) {
                done.push(i)
            }
        }
        
        if (done.length > 0){
            answer.push(done.length);
            progresses.splice(0, done.length)
            speeds.splice(0, done.length)
            done = [];
        }
    }
    
    return answer;
}

module.exports = solution;