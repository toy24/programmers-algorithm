const solution = (board, moves) => {  
  const stack = [];
  
  let answer = 0;
  // 들어온 무브대로 확인
  for (let i = 0; i < moves.length; i = i + 1) {
      let item = 0;
      const moveIndex = moves[i] - 1;
      
      // 열 확인
      for (let columnIndex = 0; columnIndex < board.length; columnIndex = columnIndex + 1) {
          if (board[columnIndex][moveIndex] > 0) {
              item = board[columnIndex][moveIndex];
              board[columnIndex][moveIndex] = 0;
              stack.push(item);
              break;
          }
      }
      
      if (stack.length > 1) {
          // 바구니에서 아이템이 같을 경우
          if (stack[stack.length - 1] === stack[stack.length - 2]) {
              stack.splice(-2, 2);
              answer = answer + 2;
          }
      }
  }
  
  return answer;
};