const PAD = [
  ['*', 7, 4, 1],
  [0, 8, 5, 2],
  ['#', 9, 6, 3],
];

const LEFT_TOUCH = 'L';
const RIGHT_TOUCH = 'R';
const LEFT_HANDLER = 'left';
const RIGHT_HANDLER = 'right';

const solution = (numbers, hand) => {
  if (!(1 <= numbers.length && numbers.length <= 1_000)) {
    throw new TypeError();
  }

  if (numbers.some((num) => !(0 <= num && num <= 9))) {
    throw new TypeError();
  }

  if (![LEFT_HANDLER, RIGHT_HANDLER].includes(hand)) {
    throw new TypeError();
  }

  let leftIdx = [0, 0];
  let rightIdx = [2, 0];

  return numbers
    .map((n) => {
      if (n % 3 === 1) {
        leftIdx = [0, PAD[0].indexOf(n)];
        return LEFT_TOUCH;
      } else if (n > 0 && n % 3 === 0) {
        rightIdx = [2, PAD[2].indexOf(n)];
        return RIGHT_TOUCH;
      }

      const midIdx = PAD[1].indexOf(n);
      // 같은 열일 경우 포지션으로 계산
      const leftGap =
        leftIdx[0] === 1
          ? Math.abs(leftIdx[1] - midIdx) - 1
          : Math.abs(leftIdx[1] - midIdx);
      const rightGap =
        rightIdx[0] === 1
          ? Math.abs(rightIdx[1] - midIdx) - 1
          : Math.abs(rightIdx[1] - midIdx);

      if (leftGap === rightGap) {
        switch (hand) {
          case LEFT_HANDLER: {
            leftIdx = [1, midIdx];
            return LEFT_TOUCH;
          }

          case RIGHT_HANDLER: {
            rightIdx = [1, midIdx];
            return RIGHT_TOUCH;
          }
        }
      } else if (leftGap < rightGap) {
        leftIdx = [1, midIdx];
        return LEFT_TOUCH;
      } else {
        rightIdx = [1, midIdx];
        return RIGHT_TOUCH;
      }
    })
    .join('');
};

module.exports = solution;
