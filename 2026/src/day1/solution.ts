const parseInput = (input: string): string[] =>
  input.split("\n").filter((line) => !!line);

const getSortedList = (ids: string[]) => {
  const counts = ids.reduce(
    (m, n) => ({ ...m, [n]: (m[n] ?? 0) + 1 }),
    {} as Record<string, number>,
  );

  return Object.entries(counts)
    .sort(([_, aC], [__, bC]) => bC - aC)
    .map(([n]) => parseInt(n, 10));
};

export function part1(input: string): number {
  const sorted = getSortedList(parseInput(input));
  return sorted.slice(0, 3).reduce((p, n) => n * p);
}

export function part2(input: string): number {
  const sorted = getSortedList(parseInput(input));
  return sorted.slice(-3).reduce((p, n) => n * p);
}
