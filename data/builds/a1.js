/* Strict JSON between the brackets: tools/build.py reads it too. Empty fields are listed as "to add" in the owner's view and hidden from visitors */
JOURNAL_BUILD({
 "id": "A1",
 "goal": "Digital I/O, pull-ups, software debounce.",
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
  "program": "a1",
  "circuit": "a1",
  "parts": [
   ["Arduino Uno R3", 1],
   ["Push button", 1],
   ["5 mm LED", 4],
   ["330 Ω resistor", 4]
  ],
  "try": "Press the button. The light moves on one place per press, although the contacts bounce and the pin changes several times.",
  "wiring": {
   "size": [430, 430],
   "parts": [
    {
     "id": "uno",
     "name": "Uno",
     "el": "wokwi-arduino-uno",
     "x": 80,
     "y": 215
    },
    {
     "id": "button",
     "el": "wokwi-pushbutton",
     "x": 300,
     "y": 60,
     "attrs": {
      "color": "red"
     }
    },
    {
     "id": "led0",
     "el": "wokwi-led",
     "x": 20,
     "y": 12,
     "attrs": {
      "color": "orange"
     }
    },
    {
     "id": "led1",
     "el": "wokwi-led",
     "x": 75,
     "y": 12,
     "attrs": {
      "color": "orange"
     }
    },
    {
     "id": "led2",
     "el": "wokwi-led",
     "x": 130,
     "y": 12,
     "attrs": {
      "color": "orange"
     }
    },
    {
     "id": "led3",
     "el": "wokwi-led",
     "x": 185,
     "y": 12,
     "attrs": {
      "color": "orange"
     }
    },
    {
     "id": "r0",
     "el": "wokwi-resistor",
     "x": 40.65,
     "y": 60,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r1",
     "el": "wokwi-resistor",
     "x": 95.65,
     "y": 60,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r2",
     "el": "wokwi-resistor",
     "x": 150.65,
     "y": 60,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    },
    {
     "id": "r3",
     "el": "wokwi-resistor",
     "x": 205.65,
     "y": 60,
     "rot": 90,
     "attrs": {
      "value": "330"
     }
    }
   ],
   "wires": [
    ["led0:A", "uno:11", "y196", "#E0A030", "Pin 11 lights LED 1"],
    ["led0:C", "r0:1", "", "#8A98A3", "LED 1, short leg, to its resistor"],
    ["r0:2", "uno:GND.1", "y132", "#8A98A3", "330 Ω holds LED 1 to a safe current"],
    ["led1:A", "uno:10", "y184", "#E0A030", "Pin 10 lights LED 2"],
    ["led1:C", "r1:1", "", "#8A98A3", "LED 2, short leg, to its resistor"],
    ["r1:2", "uno:GND.1", "y132", "#8A98A3", "330 Ω holds LED 2 to a safe current"],
    ["led2:A", "uno:9", "y172", "#E0A030", "Pin 9 lights LED 3"],
    ["led2:C", "r2:1", "", "#8A98A3", "LED 3, short leg, to its resistor"],
    ["r2:2", "uno:GND.1", "y132", "#8A98A3", "330 Ω holds LED 3 to a safe current"],
    ["led3:A", "uno:8", "y160", "#E0A030", "Pin 8 lights LED 4"],
    ["led3:C", "r3:1", "", "#8A98A3", "LED 4, short leg, to its resistor"],
    ["r3:2", "uno:GND.1", "y132", "#8A98A3", "330 Ω holds LED 4 to a safe current"],
    ["button:2.l", "uno:2", "x285 y150", "#4C9BE0", "Pin 2 reads the button; its pull-up keeps it high"],
    ["button:1.l", "uno:GND.1", "x268 y132", "#8A98A3", "A press joins pin 2 to ground, so it reads low"]
   ]
  }
 }
});
