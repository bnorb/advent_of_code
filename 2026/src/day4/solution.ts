const validate = (barcode: string[], sequence: string[]) => {
  let start = 0;
  let end = Math.min(start + sequence.length, barcode.length);
  while (start < barcode.length) {
    for (let i = 0; i < end - start; i++) {
      const barcodeChar = barcode[start + i];
      const seqChar = sequence[i];
      if (barcodeChar === "?") {
        continue;
      }

      if (seqChar === "?") {
        sequence[i] = barcodeChar;
        continue;
      }

      if (barcodeChar !== seqChar) {
        return false;
      }
    }

    start += sequence.length;
    end = Math.min(start + sequence.length, barcode.length);
  }

  return true;
};

const findMin = (barcodeStr: string) => {
  const barcode = barcodeStr.split("");
  for (let i = 1; i <= barcode.length; i++) {
    const sequence = barcode.slice(0, i);
    if (validate(barcode, sequence)) {
      return i;
    }
  }

  throw new Error("not found");
};

export function part1(input: string): number {
  const barcodes = input.trim().split("\n");

  return barcodes
    .map((barcode) => findMin(barcode))
    .reduce((sum, min) => sum + min, 0);
}

export function part2(input: string): number {
  const barcode = input.trim().replaceAll(/\n/g, "");
  return findMin(barcode);
}
