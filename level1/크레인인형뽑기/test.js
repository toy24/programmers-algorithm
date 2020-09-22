const fs = require('fs/promises');
const path = require('path');

const ekshin = require('./ekshin');

let data = {};
beforeAll(async () => {
  const rawData = await fs.readFile(path.join(__dirname, 'data.json'));
  data = JSON.parse(rawData);
});

describe('크레인인형뽑기 테스트', () => {
  it('@ekshin', () => {
    expect(ekshin(...data.parameters)).toBe(data.expected);
  });
});
