const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');

describe('다트 게임', () => {
  const data = [
    ['1S2D*3T', 37],
    ['1D2S#10S', 9],
    ['1D2S0T', 3],
    ['1S*2T*3S', 23],
    ['1D#2S*3S', 5],
    ['1T2D3D#', -4],
    ['1D2S3T*', 59],
  ];

  it.each(cloneDeep(data))('@hykim', (dartResult, expected) => {
    expect(hykim(dartResult)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (dartResult, expected) => {
    expect(ekshin(dartResult)).toEqual(expected);
  });
});
