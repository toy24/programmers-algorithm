const data = require('./_data');
const ekshin = require('./ekshin');

describe('크레인인형뽑기 테스트', () => {
  it('@ekshin', () => {
    expect(ekshin(...data.parameters)).toBe(data.expected);
  });
});
