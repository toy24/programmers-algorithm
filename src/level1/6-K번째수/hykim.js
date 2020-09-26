function solution(array, commands) {
  var answer = [];
  let commandLength = commands.length;
  for (let i = 0; i < commandLength; i++) {
    let data = [];
    const startIndex = commands[i][0] - 1;
    const lastIndex = commands[i][1];
    const newData = array.slice(startIndex, lastIndex);
    newData.sort((a, b) => {
      return a - b;
    });
    answer.push(newData[commands[i][2] - 1]);
  }
  return answer;
}

module.exports = solution;
