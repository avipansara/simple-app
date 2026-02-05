const sort = require('../src/sort');

describe('Package sorting', () => {
  test('STANDARD package', () => {
    expect(sort(50, 40, 30, 10)).toBe('STANDARD');
  });

  test('Bulky by volume', () => {
    expect(sort(100, 100, 100, 10)).toBe('SPECIAL');
  });

  test('Bulky by dimension', () => {
    expect(sort(150, 20, 20, 5)).toBe('SPECIAL');
  });

  test('Heavy package', () => {
    expect(sort(50, 40, 30, 25)).toBe('SPECIAL');
  });

  test('Heavy and bulky package', () => {
    expect(sort(200, 100, 100, 30)).toBe('REJECTED');
  });

  test('Edge case: exactly at limits', () => {
    expect(sort(100, 100, 100, 20)).toBe('REJECTED');
  });

  test('Invalid input', () => {
    expect(() => sort(-1, 10, 10, 5)).toThrow();
  });
});
