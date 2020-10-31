function solution(data) {
  const [count,line] = data.split(" ");
  for(let i=0; i < line; i++) {
      console.log('*'.repeat(count));
  }
}

module.exports = solution;
