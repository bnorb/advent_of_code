import { Microwave } from "./lib/microwave.js";

const hashState = (current: number, buttonIdx: number) =>
  buttonIdx * 10000 + current;

const bfs = (microwave: Microwave, pushLimit: number, displayLimit: number) => {
  const q: [number, number][] = [[0, 0]];
  const seenStates = new Set<number>();
  const found = new Set([0]);

  while (q.length) {
    const [current, pushed] = q.shift()!;

    if (pushLimit > -1 && pushed >= pushLimit) {
      continue;
    }

    let i = 0;
    for (const button of microwave.buttons) {
      i++;

      const next = button(current);
      if (next === current) {
        continue;
      }

      if (displayLimit > -1 && next.toString(10).length > displayLimit) {
        continue;
      }

      const hash = hashState(current, i);
      if (seenStates.has(hash)) {
        continue;
      }

      seenStates.add(hash);
      found.add(next);
      q.push([next, pushed + 1]);
    }
  }

  return found;
};

export function part1(input: string): number {
  const microwave = new Microwave(input);
  const found = bfs(microwave, 3, -1);
  return [...found].reduceRight((s, n) => s + n);
}

export function part2(input: string): number {
  const microwave = new Microwave(input);
  const found = bfs(microwave, -1, 4);
  return [...found].reduceRight((s, n) => s + n);
}
