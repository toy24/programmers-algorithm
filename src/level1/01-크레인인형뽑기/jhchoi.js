function solution(board, moves) {
    var answer = 0;
    var stack = []
    var boardLength = board[0].length;
    
    for (var i = 0; i < moves.length; i++) {
        var column = moves[i] - 1;
        for (var row = 0; row < boardLength; row++) {
            if (board[row][column] > 0) {
                var length = stack.length;
                if (board[row][column] === stack[length - 1]) {
                    answer += 2;
                    stack.pop();
                } else {
                    stack.push(board[row][column]);
                }
                board[row][column] = 0;
                break;
            }
        }
    }
    
    return answer;
}

module.exports = solution;