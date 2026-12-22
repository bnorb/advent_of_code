type Button = (current: number) => number;

export class Microwave {
  public readonly buttons: readonly Button[] = [];

  public constructor(buttonsStr: string) {
    const buttons: Button[] = [];

    buttonsStr
      .trim()
      .split(" ")
      .forEach((button) => {
        if (button === "[oct]") {
          buttons.push((current) => parseInt(current.toString(8), 10));
          return;
        }

        if (button === "[bksp]") {
          buttons.push((current) => Math.floor(current / 10));
          return;
        }

        let match = button.match(/\[\*(\d+)\]/);
        if (match) {
          buttons.push((current) => current * parseInt(match![1], 10));
          return;
        }

        match = button.match(/\[\/(\d+)\]/);
        if (match) {
          buttons.push((current) =>
            Math.floor(current / parseInt(match![1], 10)),
          );
          return;
        }

        match = button.match(/\[(\d+)\]/);
        if (match) {
          buttons.push((current) =>
            parseInt(`${current.toString(10)}${match![1]}`, 10),
          );
          return;
        }

        match = button.match(/\[(\d+)->(\d+)\]/);
        if (match) {
          buttons.push((current) =>
            parseInt(current.toString(10).replaceAll(match![1], match![2]), 10),
          );
          return;
        }

        throw new Error("Invalid button");
      });

    this.buttons = Object.freeze(buttons);
  }
}
