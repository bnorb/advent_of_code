import { Forest } from "./lib/forest.js";

export function part1(input: string): number {
  const forest = new Forest(input);
  return forest.countSquares();
}

export function part2(input: string): number {
  const forest = new Forest(input);
  return forest.countSquares(true);
}
