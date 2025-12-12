// Mocha test demo
const assert = require('assert');
const add = require('./22_unit_testing');
describe('Add', () => {
  it('should add numbers', () => {
    assert.strictEqual(add(2, 3), 5);
  });
});