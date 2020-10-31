const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const ghkim = require('./ghkim');
const jhchoi = require('./jhchoi');

describe('완주하지못한선수 테스트', () => {
  const data = [
    [['leo', 'kiki', 'eden'], ['eden', 'kiki'], 'leo'],
    [
      ['marina', 'josipa', 'nikola', 'vinko', 'filipa'],
      ['josipa', 'filipa', 'marina', 'nikola'],
      'vinko',
    ],
    [
      ['mislav', 'stanko', 'mislav', 'ana'],
      ['stanko', 'ana', 'mislav'],
      'mislav',
    ],
  ];

  it.each(cloneDeep(data))('@hykim', (participant, completion, expected) => {
    expect(hykim(participant, completion)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (participant, completion, expected) => {
    expect(ekshin(participant, completion)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ghkim', (participant, completion, expected) => {
    expect(ghkim(participant, completion)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (participant, completion, expected) => {
    expect(jhchoi(participant, completion)).toEqual(expected);
  });
});
