function solution(priorities, location) {
    var sortedPriorities = [...priorities].sort((a,b) => b-a);
     var answer = 0;
   while(priorities.length>0){
        if (sortedPriorities[0] > priorities[0]){
         
            priorities.push(priorities[0]);
            priorities.shift();
            location = --location < 0? priorities.length -1  : location
        } else {
            priorities.shift();
            sortedPriorities.shift();
            answer++;
            if (-- location < 0) {
                return answer;
            }
        }
    }
   
    return answer;
}
module.exports = solution;