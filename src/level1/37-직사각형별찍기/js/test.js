const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');

describe('직사각형 별찍기', () => {
  const data = [
    ['5 3', '*****\n*****\n*****'],
  ];

  beforeEach(() => {
    console.log = jest.fn();
  });

  it.each(cloneDeep(data))('@hykim', (input, expected) => {
    expect(hykim(input)).toBeUndefined();
    // expect(console.log).toHaveBeenCalledWith(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (input, expected) => {
    expect(ekshin(input)).toBeUndefined();
    expect(console.log).toHaveBeenCalledWith(expected);
  });
});
