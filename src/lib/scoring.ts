export interface ScoreInput {
  correct: boolean;
  testsPass: boolean;
  diffLines: number;
  seconds: number;
  timeout?: boolean;
}

export interface ScoreResult {
  points: number;
  lifeDelta: number;
}

export function score(input: ScoreInput): ScoreResult {
  const { correct, testsPass, diffLines, seconds, timeout } = input;
  if (timeout || !correct || !testsPass) {
    return { points: 0, lifeDelta: -1 };
  }
  const diffBonus = Math.max(0, 50 - diffLines / 2);
  const timeBonus = Math.max(0, 25 - seconds / 2);
  return { points: 100 + diffBonus + timeBonus, lifeDelta: 0 };
}
