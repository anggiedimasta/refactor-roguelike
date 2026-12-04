import { describe, expect, it } from 'vitest';
import { score } from './scoring';

describe('score', () => {
  it('awards base + bonuses for correct passing answer', () => {
    const r = score({ correct: true, testsPass: true, diffLines: 0, seconds: 0 });
    expect(r.points).toBe(175);
    expect(r.lifeDelta).toBe(0);
  });
  it('caps bonuses at 0 floor', () => {
    const r = score({ correct: true, testsPass: true, diffLines: 200, seconds: 100 });
    expect(r.points).toBe(100);
  });
  it('partial bonuses', () => {
    const r = score({ correct: true, testsPass: true, diffLines: 20, seconds: 10 });
    expect(r.points).toBe(100 + 40 + 20);
  });
  it('wrong answer gives 0 and -1 life', () => {
    const r = score({ correct: false, testsPass: false, diffLines: 0, seconds: 0 });
    expect(r.points).toBe(0);
    expect(r.lifeDelta).toBe(-1);
  });
  it('correct but tests fail is wrong', () => {
    const r = score({ correct: true, testsPass: false, diffLines: 0, seconds: 0 });
    expect(r.points).toBe(0);
    expect(r.lifeDelta).toBe(-1);
  });
  it('timeout is wrong', () => {
    const r = score({ correct: true, testsPass: true, diffLines: 0, seconds: 5, timeout: true });
    expect(r.points).toBe(0);
    expect(r.lifeDelta).toBe(-1);
  });
});
