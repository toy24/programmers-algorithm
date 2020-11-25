const MULTIPLIER = {
  S: 1,
  D: 2,
  T: 3,
};

const solution = (dartResult) => {
  if (!/^[0-9|S|D|T|*|#]+$/.test(dartResult)) {
    throw new TypeError();
  }

  let top = -1;
  const stack = [];

  for (let i = 0; i < dartResult.length; i = i + 1) {
    switch (dartResult[i]) {
      case 'S':
      case 'D':
      case 'T': {
        stack[top] = Math.pow(stack[top], MULTIPLIER[dartResult[i]]);
        break;
      }

      case '*': {
        stack[top] = stack[top] * 2;
        if (top !== 0) {
          stack[top - 1] = stack[top - 1] * 2;
        }
        break;
      }

      case '#': {
        stack[top] = stack[top] * -1;
        break;
      }

      default: {
        if (dartResult[i] === '1' && dartResult[i + 1] === '0') {
          stack.push(10);
          i = i + 1;
        } else {
          stack.push(Number(dartResult[i]));
        }

        top = top + 1;
      }
    }
  }

  return stack.reduce((state, current) => state + current, 0);
};

module.exports = solution;
