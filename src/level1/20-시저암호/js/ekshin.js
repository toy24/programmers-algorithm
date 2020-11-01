const getCaesarCode = (code, move, maxCode) => {
  let caesarCode = code + move;
  if (caesarCode > maxCode) {
    caesarCode = caesarCode - 26;
  }

  return String.fromCharCode(caesarCode);
};

const solution = (s, n) => {
  if (!(1 <= n && n <= 25)) {
    throw new TypeError();    
  }
    
  if (!/^[a-zA-Z\s]{1,8000}$/.test(s)) {
    throw new TypeError();
  }
    
  return s
      .split('')
      .map((char) => {
        const code = char.charCodeAt(0);
        if (code === 32) {
          return char;
        } else if (65 <= code && code <= 90) {
          return getCaesarCode(code, n, 90);
        } else if (97 <= code && code <= 122) {
          return getCaesarCode(code, n, 122);
        }
      })
      .join('');
};

module.exports = solution;
