const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('모의고사 테스트', () => {
  const data = [
    [[1, 2, 3, 4, 5], [1]],
    [
      [1, 3, 2, 4, 2],
      [1, 2, 3],
    ],
  ];

  it.each(cloneDeep(data))('@hykim', (answers, expected) => {
    expect(hykim(answers)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (answers, expected) => {
    expect(ekshin(answers)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (answers, expected) => {
    expect(ekshin(answers)).toEqual(expected);
  });
});
