// A1, example program: a button moves one light along four LEDs.
// Written for the build page's simulator; it also runs on a real Uno.
// Button: pin 2 to ground, using the chip's own pull-up (pressed reads LOW).
// LEDs: pins 11, 10, 9, 8, each through a 330 ohm resistor to ground.

const byte BUTTON = 2;
const byte LEDS[] = {11, 10, 9, 8};
const unsigned long SETTLE_MS = 20;   // the reading has to hold still this long

bool lastReading = HIGH;   // what the pin said a moment ago
bool button = HIGH;        // the debounced state
unsigned long changedAt = 0;
unsigned int edges = 0;    // every change seen on the pin, bounces included
unsigned int presses = 0;  // the ones that count

void show(byte n) {
  for (byte i = 0; i < 4; i++) digitalWrite(LEDS[i], i == n);
}

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  for (byte i = 0; i < 4; i++) pinMode(LEDS[i], OUTPUT);
  Serial.begin(9600);
  Serial.println(F("Press the button."));
  show(0);
}

void loop() {
  bool reading = digitalRead(BUTTON);
  if (reading != lastReading) {
    lastReading = reading;
    changedAt = millis();
    edges++;
  }
  if (reading != button && millis() - changedAt >= SETTLE_MS) {
    button = reading;
    if (button == LOW) {
      presses++;
      show(presses % 4);
      Serial.print(F("press "));
      Serial.print(presses);
      Serial.print(F(", changes seen on the pin: "));
      Serial.println(edges);
    }
  }
}
