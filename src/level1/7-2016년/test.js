const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('2016년', () => {
  const data = [[5, 24, 'TUE']];

  it.each(cloneDeep(data))('@ekshin', (array, commands, expected) => {
    expect(ekshin(array, commands)).toEqual(expected);
  });
});
