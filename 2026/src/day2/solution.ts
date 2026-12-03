const COLOR_INDEX: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const COLORS = 6;

const countSteps = (instructions: string[]) => {
  const [stepsTaken] = instructions.reduce(
    ([stepsTaken, currentIndex], instruction) => {
      const instructionIndex = COLOR_INDEX[instruction];
      if (instructionIndex > currentIndex) {
        stepsTaken += instructionIndex - currentIndex;
      } else {
        stepsTaken += COLORS - (currentIndex - instructionIndex);
      }

      return [stepsTaken, instructionIndex];
    },
    [0, 0],
  );

  return stepsTaken;
};

const parseInput = (input: string): string[] => input.trim().split("");

export function part1(input: string): number {
  return countSteps(parseInput(input));
}

export function part2(input: string): number {
  const instructions = parseInput(input);
  const colorImportance = structuredClone(COLOR_INDEX);
  colorImportance.r = 6;
  instructions.sort((a, b) => {
    if (a === b) return 0;

    return colorImportance[b] - colorImportance[a];
  });

  return countSteps(instructions);
}
