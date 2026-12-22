// A3, example program: checks a 14-pin 74HC logic chip against its truth table.
// Written for the build page's simulator; it also runs on a real Uno.
// Send the type over Serial (9600 baud, newline): 00, 02, 04, 08, 32 or 86.
// Every signal goes through a 1 k resistor: if you name the wrong type, an Arduino
// output can meet a chip output, and the resistor keeps that current small.

// Arduino pin for chip pin 1..14 (0 = power: 7 is ground, 14 is 5 V)
const byte WIRE[15] = {0, 7, 6, 5, 4, 3, 2, 0, 13, 12, 11, 10, 9, 8, 0};

// four gates of two inputs and an output, as chip pins {a, b, out}
const byte USUAL[4][3] = {{1, 2, 3}, {4, 5, 6}, {9, 10, 8}, {12, 13, 11}};
const byte NOR02[4][3] = {{2, 3, 1}, {5, 6, 4}, {8, 9, 10}, {11, 12, 13}};
const byte INV04[6][2] = {{1, 2}, {3, 4}, {5, 6}, {9, 8}, {11, 10}, {13, 12}};

bool check(byte gate, byte out, bool want) {
  delayMicroseconds(5);                       // far longer than the chip needs
  bool got = digitalRead(WIRE[out]);
  if (got == want) return true;
  Serial.print(F("  gate ")); Serial.print(gate + 1);
  Serial.print(F(", pin ")); Serial.print(out);
  Serial.print(F(": wanted ")); Serial.print(want);
  Serial.print(F(", got ")); Serial.println(got);
  return false;
}

bool logic(int type, bool a, bool b) {
  switch (type) {
    case 0:  return !(a && b);
    case 2:  return !(a || b);
    case 8:  return a && b;
    case 32: return a || b;
    default: return a != b;                   // 86
  }
}

void letGo() {
  for (byte p = 1; p <= 14; p++) if (WIRE[p]) pinMode(WIRE[p], INPUT);
}

void test(int type) {
  bool good = true;
  letGo();
  if (type == 4) {
    for (byte g = 0; g < 6; g++) pinMode(WIRE[INV04[g][0]], OUTPUT);
    for (byte g = 0; g < 6; g++)
      for (byte a = 0; a < 2; a++) {
        digitalWrite(WIRE[INV04[g][0]], a);
        good &= check(g, INV04[g][1], !a);
      }
  } else {
    const byte (*gates)[3] = type == 2 ? NOR02 : USUAL;
    for (byte g = 0; g < 4; g++) {
      pinMode(WIRE[gates[g][0]], OUTPUT);
      pinMode(WIRE[gates[g][1]], OUTPUT);
    }
    for (byte g = 0; g < 4; g++)
      for (byte in = 0; in < 4; in++) {
        bool a = in & 1, b = in & 2;
        digitalWrite(WIRE[gates[g][0]], a);
        digitalWrite(WIRE[gates[g][1]], b);
        good &= check(g, gates[g][2], logic(type, a, b));
      }
  }
  letGo();
  Serial.print(F("74HC"));
  if (type < 10) Serial.print('0');
  Serial.print(type);
  Serial.println(good ? F(": PASS") : F(": FAIL"));
}

void setup() {
  Serial.begin(9600);
  Serial.println(F("Type 00, 02, 04, 08, 32 or 86."));
}

void loop() {
  static char line[4];
  static byte n = 0;
  while (Serial.available()) {
    char c = Serial.read();
    if (c != '\n' && c != '\r') { if (n < 3) line[n++] = c; continue; }
    if (!n) continue;
    line[n] = 0; n = 0;
    int type = atoi(line);
    if (isdigit(line[0]) && (type == 0 || type == 2 || type == 4 || type == 8 || type == 32 || type == 86)) test(type);
    else Serial.println(F("I don't know that type."));
  }
}
