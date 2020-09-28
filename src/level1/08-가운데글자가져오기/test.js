const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('2016년', () => {
  const data = [
    ['abcde', 'c'],
    ['qwer', 'we'],
  ];

  it.each(cloneDeep(data))('@hykim', (s, expected) => {
    expect(hykim(s)).toEqual(expected);
  });
});
