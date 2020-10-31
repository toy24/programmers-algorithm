function solution(s, n) {
  let answer = '';
  const spaceChar = 32;
  const aUpperChar = 65;
  const zUpperChar = 90;
  const aLowerChar = 97;
  const zLowerChar = 122;
  const sLength = s.length;
  for (let i = 0; i < sLength; i++) {
    let charCode = s.charCodeAt(i);
    if (charCode === 32) {
      answer += String.fromCharCode(charCode);
      continue;
    }

    let newCharCode = charCode + n;

    if (
      (charCode <= zUpperChar && newCharCode > zUpperChar) ||
      (charCode >= aLowerChar && newCharCode > zLowerChar)
    ) {
      newCharCode -= 26;
    }

    answer += String.fromCharCode(newCharCode);
  }

  return answer;
}

module.exports = solution;
