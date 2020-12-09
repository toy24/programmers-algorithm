function solution(n) {
    var answer = [];
    var direction = [
        [1 , 0], //down
        [0 , 1], //right
        [-1 , -1] //left_up        
    ];
    var current_position = [0, 0];
    var current_direction = 0;

    var direction_count = 0;
    var total_count = ((n+1)*n)/2
    var mat = Array.from(Array(n), () => Array(n).fill(0))
  
 
    for (var i = 0; i < total_count; i++) {
        direction_count++;
        if (direction_count === n) {
            direction_count  = 0;
            n --;
            current_direction++;
        }
            if (mat[current_position[0]][current_position[1]] === 0) {
                mat[current_position[0]][current_position[1]] = i+1;
                 current_position[0] += direction[current_direction%3][0];
                current_position[1] += direction[current_direction%3][1];
            } 
    }
    
    mat.forEach(row =>{
        row.forEach(x => {
            if (x!==0){
                answer.push(x);
            }
        })
    })

    return answer;
}

module.exports = solution;