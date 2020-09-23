const { readFile } = require('fs');
const path = require('path');
const { promisify } = require('util');

const hykim = require('./hykim');

const readFileAsync = promisify(readFile);

let data = {};
beforeEach(async () => {
  const rawData = await readFileAsync(path.join(__dirname, 'data.json'));
  console.log(rawData);
  data = JSON.parse(rawData);
});

describe('완주하지못한선수 테스트', () => {
  it('@hykim', () => {
    expect(hykim(...data.parameters)).toEqual(data.expected);
  });
});
