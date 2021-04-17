const ekshin = require('./ekshin');

describe('스킬트리', () => {
  const data = [['CBD', ['BACDE', 'CBADF', 'AECB', 'BDA'], 2]];

  it.each([...data])('@ekshin', (skill, skill_trees, expected) => {
    expect(ekshin(skill, skill_trees)).toEqual(expected);
  });
});
