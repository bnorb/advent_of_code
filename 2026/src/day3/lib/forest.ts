type Coords = { row: number; col: number };

export class Forest {
  private readonly width: number;

  private lastRow: number = 0;

  private treeSet: Set<number> = new Set();
  private treeList: Coords[] = [];

  public constructor(str: string) {
    const lines = str.trim().split("\n");
    this.width = lines[0].length;

    lines.forEach((row, rowIdx) =>
      row.split("").forEach((cell, colIdx) => {
        if (cell === "#") {
          this.treeSet.add(this.hashCoords(rowIdx, colIdx));
          this.treeList.push({ row: rowIdx, col: colIdx });
          this.lastRow = rowIdx;
        }
      }),
    );
  }

  public countSquares(countRotated = false) {
    let squares = 0;
    for (
      let firstCornerTreeIndex = 0;
      firstCornerTreeIndex < this.treeList.length - 1;
      firstCornerTreeIndex++
    ) {
      const firstCornerTree = this.treeList[firstCornerTreeIndex];
      if (firstCornerTree.row >= this.lastRow) {
        break;
      }

      for (
        let nextCornerTreeIndex = firstCornerTreeIndex + 1;
        nextCornerTreeIndex < this.treeList.length;
        nextCornerTreeIndex++
      ) {
        const nextCornerTree = this.treeList[nextCornerTreeIndex];

        const dH = nextCornerTree.col - firstCornerTree.col;
        if (dH <= 0) continue; // if it's a square we already counted it

        const dV = nextCornerTree.row - firstCornerTree.row; // only non-negative, due to order of list

        if (!countRotated && dV !== 0) break;

        if (
          firstCornerTree.col - dV < 0 ||
          nextCornerTree.row + dH > this.lastRow
        ) {
          continue;
        }

        if (
          this.treeSet.has(
            this.hashCoords(firstCornerTree.row + dH, firstCornerTree.col - dV),
          ) &&
          this.treeSet.has(
            this.hashCoords(nextCornerTree.row + dH, nextCornerTree.col - dV),
          )
        ) {
          squares++;
        }
      }
    }

    return squares;
  }

  private hashCoords(row: number, col: number) {
    return row * this.width + col;
  }
}
