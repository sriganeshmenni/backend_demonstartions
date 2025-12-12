// Jest test demo
const add = require('./22_unit_testing');
test('adds 2 + 3', () => {
  expect(add(2, 3)).toBe(5);
});