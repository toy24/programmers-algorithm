const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('[1차] 비밀지도', () => {
  const data = [
    [
      5,
      [9, 20, 28, 18, 11],
      [30, 1, 21, 17, 28],
      ['#####', '# # #', '### #', '#  ##', '#####'],
    ],
    [
      6,
      [46, 33, 33, 22, 31, 50],
      [27, 56, 19, 14, 14, 10],
      ['######', '###  #', '##  ##', ' #### ', ' #####', '### # '],
    ],
  ];

  it.each(cloneDeep(data))('@hykim', (n, arr1, arr2, expected) => {
    expect(hykim(n, arr1, arr2)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (n, arr1, arr2, expected) => {
    expect(ekshin(n, arr1, arr2)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (n, arr1, arr2, expected) => {
    expect(jhchoi(n, arr1, arr2)).toEqual(expected);
  });
});
