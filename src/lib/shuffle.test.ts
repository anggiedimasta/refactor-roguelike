import { describe, expect, it } from 'vitest';
import { shuffle } from './shuffle';

describe('shuffle', () => {
  it('is deterministic for same seed', () => {
    const a = shuffle([1, 2, 3, 4, 5], 42);
    const b = shuffle([1, 2, 3, 4, 5], 42);
    expect(a).toEqual(b);
  });
  it('contains same elements', () => {
    const r = shuffle([1, 2, 3, 4, 5], 7);
    expect([...r].sort()).toEqual([1, 2, 3, 4, 5]);
  });
  it('differs across seeds', () => {
    expect(shuffle([1, 2, 3, 4, 5], 1)).not.toEqual(shuffle([1, 2, 3, 4, 5], 2));
  });
});
