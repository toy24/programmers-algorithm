const solution = (participants, completion) => { 
  participants.sort();
  completion.sort();

  for (let i = 0; i < completion.length; i = i + 1) {
    if (participants[i] !== completion[i]) {
      return participants[i];
    }
  }
    
  return participants[participants.length - 1];
};

module.exports = solution;
