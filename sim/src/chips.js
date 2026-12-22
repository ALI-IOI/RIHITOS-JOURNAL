// The logic chips of the example builds, as rules between their pins.

// 74HC595: a bit goes in on each rising edge of the shift clock; the rising latch copies all eight to the outputs
export function shift595(level) {   // level: { data, clock, latch } → functions returning true for high
  let shift = 0, out = 0, clock = false, latch = false;
  return {
    update() {
      const c = level.clock(), l = level.latch();
      if (c && !clock) shift = ((shift << 1) | (level.data() ? 1 : 0)) & 255;
      if (l && !latch) out = shift;
      clock = c; latch = l;
    },
    get out() { return out; },   // bit 0 is QA, bit 7 is QH
  };
}

const TWO = { usual: [[1, 2, 3], [4, 5, 6], [9, 10, 8], [12, 13, 11]], nor: [[2, 3, 1], [5, 6, 4], [8, 9, 10], [11, 12, 13]] };
const INV = [[1, 2], [3, 4], [5, 6], [9, 8], [11, 10], [13, 12]];
export const LOGIC = {
  "74HC00": { name: "NAND", gates: TWO.usual, f: (a, b) => !(a && b) },
  "74HC02": { name: "NOR", gates: TWO.nor, f: (a, b) => !(a || b) },
  "74HC04": { name: "NOT", gates: INV, f: (a) => !a },
  "74HC08": { name: "AND", gates: TWO.usual, f: (a, b) => a && b },
  "74HC32": { name: "OR", gates: TWO.usual, f: (a, b) => a || b },
  "74HC86": { name: "XOR", gates: TWO.usual, f: (a, b) => a !== b },
};
// the level of every output pin, given a function for the inputs. `dead` is a gate (from 0) whose output is stuck low.
export function gateOutputs(type, input, dead = -1) {
  const { gates, f } = LOGIC[type];
  return gates.map((g, i) => [g.at(-1), i === dead ? false : !!f(...g.slice(0, -1).map(input))]);
}
