const ekshin = require('./ekshin');

describe('3진법 뒤집기', () => {
  const data = [
    [45, 7],
    [125, 229],
  ];

  it.each([...data])('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });
});
