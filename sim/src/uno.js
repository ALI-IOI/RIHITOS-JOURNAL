// An Arduino Uno that runs a real compiled program: avr8js executes the ATmega328P's instructions, this file wires up
// the clock, timers, serial port and pins. Everything stays inside the page; a program can't reach anything else.
import { AVRADC, AVRIOPort, AVRTimer, AVRUSART, CPU, PinState, adcConfig, avrInstruction, portBConfig, portCConfig, portDConfig, timer0Config, timer1Config, timer2Config, usart0Config } from "avr8js";

export const HZ = 16e6;
const FLASH = 0x8000;

// Intel HEX, as arduino-cli writes it, to program memory. Throws a readable error for anything else.
export function parseHex(text) {
  const bytes = new Uint8Array(FLASH); let any = false, base = 0, ended = false;
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim(); if (!line || ended) continue;
    if (!/^:([0-9a-f]{2}){5,}$/i.test(line)) throw new Error("This isn't an Intel HEX file.");
    const b = line.slice(1).match(/../g).map((x) => parseInt(x, 16)), n = b[0], at = base + b[1] * 256 + b[2];
    if (b.length !== n + 5 || b.reduce((s, x) => s + x, 0) % 256) throw new Error("The HEX file is damaged: a line's checksum is wrong.");
    if (b[3] === 1) { ended = true; continue; }
    if (b[3] === 2) { base = (b[4] * 256 + b[5]) * 16; continue; }
    if (b[3] === 4) { base = (b[4] * 256 + b[5]) * 65536; continue; }
    if (b[3] !== 0) continue;
    if (at + n > FLASH) throw new Error("This program is too big for an Uno (32 KB).");
    bytes.set(b.slice(4, 4 + n), at); any = true;
  }
  if (!any) throw new Error("There is no program in this file.");
  return bytes;
}

export function createUno(hex, { onSerial = () => {}, onChange = () => {} } = {}) {
  const flash = parseHex(hex), cpu = new CPU(new Uint16Array(flash.buffer));
  [timer0Config, timer1Config, timer2Config].forEach((c) => new AVRTimer(cpu, c));
  const port = { B: new AVRIOPort(cpu, portBConfig), C: new AVRIOPort(cpu, portCConfig), D: new AVRIOPort(cpu, portDConfig) };
  const usart = new AVRUSART(cpu, usart0Config, HZ), adc = new AVRADC(cpu, adcConfig), typed = [];
  usart.onByteTransmit = (b) => onSerial(String.fromCharCode(b));
  const feed = () => { if (typed.length && usart.rxEnable && !usart.rxBusy) usart.writeByte(typed.shift()); };
  const where = (pin) => pin < 8 ? [port.D, pin] : pin < 14 ? [port.B, pin - 8] : [port.C, pin - 14];   // 14 to 19 are A0 to A5
  Object.values(port).forEach((p) => p.addListener(() => onChange()));
  return {
    cpu,
    // what the program does with a pin: "high", "low", "input" or "pullup"
    pin(n) { const [p, i] = where(n), s = p.pinState(i); return s === PinState.High ? "high" : s === PinState.Low ? "low" : s === PinState.InputPullUp ? "pullup" : "input"; },
    // what the circuit does to a pin
    drive(n, on) { const [p, i] = where(n); p.setPin(i, !!on); },
    volts(channel, v) { adc.channelValues[channel] = v; },
    say(text) { for (const c of String(text)) typed.push(c.charCodeAt(0) & 255); },
    ms: () => cpu.cycles / (HZ / 1000),
    // runs for this long in the program's own time; stops early after `budget` real milliseconds
    run(ms, budget = Infinity) {
      const end = cpu.cycles + ms * (HZ / 1000), t0 = performance.now(); let n = 0;
      while (cpu.cycles < end) {
        avrInstruction(cpu); cpu.tick();
        if ((++n & 4095) === 0) { feed(); if (performance.now() - t0 > budget) return false; }
      }
      feed(); return true;
    },
  };
}
