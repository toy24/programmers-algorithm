const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('서울에서 김서방 찾기', () => {
  const data = [[['Jane', 'Kim'], '김서방은 1에 있다']];

  it.each(cloneDeep(data))('@ekshin', (seoul, expected) => {
    expect(ekshin(seoul)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@hykim', (seoul, expected) => {
    expect(hykim(seoul)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (seoul, expected) => {
    expect(jhchoi(seoul)).toEqual(expected);
  });
});
