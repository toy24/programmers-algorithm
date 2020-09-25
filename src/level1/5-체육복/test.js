const { readFile } = require('fs');
const path = require('path');
const { promisify } = require('util');

const ekshin = require('./ekshin');

const readFileAsync = promisify(readFile);

let data = {};
beforeEach(async () => {
  const rawData = await readFileAsync(path.join(__dirname, 'data.json'));
  data = JSON.parse(rawData);
});

describe('체육복 테스트', () => {
  it('@ekshin', () => {
    expect(ekshin(...data.parameters)).toEqual(data.expected);
  })
});
