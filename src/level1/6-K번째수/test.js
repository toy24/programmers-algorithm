const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('K번째 수', () => {
  const data = [
    [
      [1, 5, 2, 6, 3, 7, 4],
      [
        [2, 5, 3],
        [4, 4, 1],
        [1, 7, 3],
      ],
      [5, 6, 3],
    ],
  ];

  it.each(cloneDeep(data))('@hykim', (array, commands, expected) => {
    console.log(array, commands);
    expect(hykim(array, commands)).toEqual(expected);
  });
});
