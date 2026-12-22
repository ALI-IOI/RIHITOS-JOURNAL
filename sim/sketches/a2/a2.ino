// A2, example program: an 8-bit counter shown on eight LEDs through one 74HC595.
// Written for the build page's simulator; it also runs on a real Uno.
// Data (SER) on pin 11, shift clock (SRCLK) on pin 12, latch (RCLK) on pin 8.

const byte DATA = 11, CLOCK = 12, LATCH = 8;
byte count = 0;
unsigned long last = 0;

void send(byte value) {
  digitalWrite(LATCH, LOW);
  for (int bit = 7; bit >= 0; bit--) {        // highest bit first, so it ends up on QH
    digitalWrite(DATA, (value >> bit) & 1);
    digitalWrite(CLOCK, HIGH);                // the chip takes the bit on this edge
    digitalWrite(CLOCK, LOW);
  }
  digitalWrite(LATCH, HIGH);                  // all eight outputs change together
}

void setup() {
  pinMode(DATA, OUTPUT);
  pinMode(CLOCK, OUTPUT);
  pinMode(LATCH, OUTPUT);
  Serial.begin(9600);
  send(count);
}

void loop() {
  if (millis() - last < 400) return;
  last += 400;
  count++;                                    // a byte rolls over from 255 to 0
  send(count);
  Serial.print(count);
  Serial.print(F(" = "));
  for (int bit = 7; bit >= 0; bit--) Serial.print((count >> bit) & 1);
  Serial.println();
}
