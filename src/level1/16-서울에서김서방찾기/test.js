const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('서울에서 김서방 찾기', () => {
  const data = [[['Jane', 'Kim'], '김서방은 1에 있다']];

  it.each(cloneDeep(data))('@ekshin', (seoul, expected) => {
    expect(ekshin(seoul)).toEqual(expected);
  });
});
