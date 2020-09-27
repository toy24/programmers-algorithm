function solution(board, moves) {
  let answer = 0;
  let stacks = [];
  for (let i = 0; i < moves.length; i++) {
    const index = moves[i] - 1;
    for (let j = 0; j < board.length; j++) {
      const value = board[j][index];
      if (value === 0) {
        continue;
      }

      if (stacks[stacks.length - 1] === value) {
        answer += 2;
        stacks.pop();
      } else {
        stacks.push(value);
      }
      board[j][index] = 0;
      break;
    }
  }
  return answer;
}

module.exports = solution;
