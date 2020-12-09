const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('다리를 지나는 트럭', () => {
  const data = [
    [2, 10, [7, 4, 5, 6], 8],
    [100, 100, [10], 101],
    [100, 100, [10, 10, 10, 10, 10, 10, 10, 10, 10, 10], 110],
  ];

  it.each(cloneDeep(data))(
    '@ekshin',
    (bridge_length, weight, truck_weights, expected) => {
      expect(ekshin(bridge_length, weight, truck_weights)).toEqual(expected);
    }
  );
});
