const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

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
    expect(hykim(array, commands)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (array, commands, expected) => {
    expect(ekshin(array, commands)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (array, commands, expected) => {
    expect(jhchoi(array, commands)).toEqual(expected);
  });
});
