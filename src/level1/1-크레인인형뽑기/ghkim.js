function solution(board, moves) {
    var answer = 0;
    var basket = [];
    moves.forEach(function (position) {
        for (var rowNum = 0; rowNum < board.length; rowNum++) {
            if (board[rowNum][position-1] === 0) {
                continue;
            }
            if (basket.length > 0 && basket[basket.length-1] === board[rowNum][position-1]){
                basket.pop();
                answer +=2;
            } else {
                basket.push(board[rowNum][position-1]);
            }

            board[rowNum][position-1] = 0;
            break;
        }
    });
    return answer;
}

module.exports = solution;
