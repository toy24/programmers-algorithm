const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('메뉴 리뉴얼', () => {
  const data = [
    [
      ['ABCFG', 'AC', 'CDE', 'ACDE', 'BCFG', 'ACDEH'],
      [2, 3, 4],
      ['AC', 'ACDE', 'BCFG', 'CDE'],
    ],
    [
      ['ABCDE', 'AB', 'CD', 'ADE', 'XYZ', 'XYZ', 'ACD'],
      [2, 3, 5],
      ['ACD', 'AD', 'ADE', 'CD', 'XYZ'],
    ],
    [
      ['XYZ', 'XWY', 'WXA'],
      [2, 3, 4],
      ['WX', 'XY'],
    ],
  ];

  it.each(cloneDeep(data))('@ekshin', (orders, course, expected) => {
    expect(ekshin(orders, course)).toEqual(expected);
  });
});
