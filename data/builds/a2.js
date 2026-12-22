/* Strict JSON between the brackets: tools/build.py reads it too. Empty fields are listed as "to add" in the owner's view and hidden from visitors */
JOURNAL_BUILD({
 "id": "A2",
 "goal": "Bitwise operations and shift registers.",
 "result": "",
 "published": "",
 "difficulty": 0,
 "plannedHours": 0,
 "hours": 0,
 "parts": [],
 "photos": [],
 "measurements": [],
 "broke": [],
 "lessons": [],
 "repo": "",
 "video": "",
 "example": {
  "program": "a2",
  "circuit": "a2",
  "parts": [
   ["Arduino Uno R3", 1],
   ["74HC595 shift register", 1],
   ["5 mm LED", 8],
   ["330 Ω resistor", 8],
   ["100 nF ceramic capacitor, between VCC and GND close to the chip (not drawn)", 1]
  ],
  "try": "Watch the count go up in binary. Three wires from the Uno control eight LEDs.",
  "wiring": {
   "size": [560, 524],
   "parts": [
    {
     "id": "uno",
     "name": "Uno",
     "el": "wokwi-arduino-uno",
     "x": 130,
     "y": 310
    },
    {
     "id": "chip",
     "name": "74HC595",
     "el": "chip",
     "x": 150,
     "y": 200,
     "label": "74HC595",
     "pins": ["GND", "QH", "QG", "QF", "QE", "QD", "QC", "QB", "QH'", "SRCLR", "SRCLK", "RCLK", "OE", "SER", "QA", "VCC"],
     "first": 8
    },
    {
     "id": "led0",
     "el": "wokwi-led",
     "x": 30,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led1",
     "el": "wokwi-led",
     "x": 78,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led2",
     "el": "wokwi-led",
     "x": 126,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led3",
     "el": "wokwi-led",
     "x": 174,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led4",
     "el": "wokwi-led",
     "x": 222,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led5",
     "el": "wokwi-led",
     "x": 270,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led6",
     "el": "wokwi-led",
     "x": 318,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led7",
     "el": "wokwi-led",
     "x": 366,
     "y": 10,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "r0",
     "el": "wokwi-resistor",
     "x": 50.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r1",
     "el": "wokwi-resistor",
     "x": 98.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r2",
     "el": "wokwi-resistor",
     "x": 146.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r3",
     "el": "wokwi-resistor",
     "x": 194.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r4",
     "el": "wokwi-resistor",
     "x": 242.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r5",
     "el": "wokwi-resistor",
     "x": 290.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r6",
     "el": "wokwi-resistor",
     "x": 338.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r7",
     "el": "wokwi-resistor",
     "x": 386.65,
     "y": 58,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    }
   ],
   "wires": [
    ["led0:A", "chip:QH", "y190", "#E0A030", "Output QH drives bit 7"],
    ["led1:A", "chip:QG", "y182", "#E0A030", "Output QG drives bit 6"],
    ["led2:A", "chip:QF", "y174", "#E0A030", "Output QF drives bit 5"],
    ["led3:A", "chip:QE", "y166", "#E0A030", "Output QE drives bit 4"],
    ["led4:A", "chip:QD", "y158", "#E0A030", "Output QD drives bit 3"],
    ["led5:A", "chip:QC", "y150", "#E0A030", "Output QC drives bit 2"],
    ["led6:A", "chip:QB", "y142", "#E0A030", "Output QB drives bit 1"],
    ["chip:QA", "led7:A", "y274 x420 y136", "#E0A030", "Output QA drives bit 0, the lowest"],
    ["led0:C", "r0:1", "", "#8A98A3", "Bit 7, short leg, to its resistor"],
    ["r0:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 7, to ground"],
    ["led1:C", "r1:1", "", "#8A98A3", "Bit 6, short leg, to its resistor"],
    ["r1:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 6, to ground"],
    ["led2:C", "r2:1", "", "#8A98A3", "Bit 5, short leg, to its resistor"],
    ["r2:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 5, to ground"],
    ["led3:C", "r3:1", "", "#8A98A3", "Bit 4, short leg, to its resistor"],
    ["r3:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 4, to ground"],
    ["led4:C", "r4:1", "", "#8A98A3", "Bit 3, short leg, to its resistor"],
    ["r4:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 3, to ground"],
    ["led5:C", "r5:1", "", "#8A98A3", "Bit 2, short leg, to its resistor"],
    ["r5:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 2, to ground"],
    ["led6:C", "r6:1", "", "#8A98A3", "Bit 1, short leg, to its resistor"],
    ["r6:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 1, to ground"],
    ["led7:C", "r7:1", "", "#8A98A3", "Bit 0, short leg, to its resistor"],
    ["r7:2", "chip:GND", "y128", "#8A98A3", "330 Ω for bit 0, to ground"],
    ["r0:2", "uno:GND.1", "y128 x20 y306", "#8A98A3", "One ground for the chip, the LEDs and the Uno"],
    ["chip:SRCLK", "uno:12", "y298", "#4C9BE0", "Shift clock: each rising edge takes in one bit"],
    ["chip:RCLK", "uno:8", "y290", "#48A868", "Latch: copies all eight bits to the outputs at once"],
    ["chip:SER", "uno:11", "y282", "#A97BE0", "Data: the next bit"],
    ["chip:OE", "uno:GND.1", "y306", "#8A98A3", "Output enable is active low, so ground keeps the outputs on"],
    ["chip:SRCLR", "uno:5V", "y276 x110 y514", "#E05252", "Clear is active low, so 5 V keeps it from clearing"],
    ["chip:VCC", "uno:5V", "y268 x450 y514", "#E05252", "5 V for the chip"]
   ]
  }
 }
});
