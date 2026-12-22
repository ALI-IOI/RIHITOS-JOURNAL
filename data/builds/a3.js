/* Strict JSON between the brackets: tools/build.py reads it too. Empty fields are listed as "to add" in the owner's view and hidden from visitors */
JOURNAL_BUILD({
 "id": "A3",
 "goal": "Arduino checks truth tables of 74HC00/02/04/08/32/86.",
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
  "program": "a3",
  "circuit": "a3",
  "parts": [
   ["Arduino Uno R3", 1],
   ["74HC00, 02, 04, 08, 32 or 86", 1],
   ["1 kΩ resistor", 12],
   ["100 nF ceramic capacitor, between pins 14 and 7 close to the chip (not drawn)", 1]
  ],
  "try": "Put a chip in the socket, say which type to test, and read the answer in the serial output. Try the one with a dead gate.",
  "wiring": {
   "size": [520, 516],
   "parts": [
    {
     "id": "uno",
     "name": "Uno",
     "el": "wokwi-arduino-uno",
     "x": 150,
     "y": 290
    },
    {
     "id": "chip",
     "name": "74HC chip",
     "el": "chip",
     "x": 230,
     "y": 90,
     "label": "74HC??",
     "pins": ["14", "13", "12", "11", "10", "9", "8", "1", "2", "3", "4", "5", "6", "7"],
     "first": 1
    }
   ],
   "wires": [
    ["chip:1", "uno:7", "y222", "#4C9BE0", "Chip pin 1, through 1 kΩ", "1 kΩ"],
    ["chip:2", "uno:6", "y212", "#48A868", "Chip pin 2, through 1 kΩ", "1 kΩ"],
    ["chip:3", "uno:5", "y202", "#A97BE0", "Chip pin 3, through 1 kΩ", "1 kΩ"],
    ["chip:4", "uno:4", "y192", "#4C9BE0", "Chip pin 4, through 1 kΩ", "1 kΩ"],
    ["chip:5", "uno:3", "y182", "#48A868", "Chip pin 5, through 1 kΩ", "1 kΩ"],
    ["chip:6", "uno:2", "y172", "#A97BE0", "Chip pin 6, through 1 kΩ", "1 kΩ"],
    ["chip:13", "uno:8", "y80 x215 y232", "#4C9BE0", "Chip pin 13, through 1 kΩ", "1 kΩ"],
    ["chip:12", "uno:9", "y70 x205 y242", "#48A868", "Chip pin 12, through 1 kΩ", "1 kΩ"],
    ["chip:11", "uno:10", "y60 x195 y252", "#A97BE0", "Chip pin 11, through 1 kΩ", "1 kΩ"],
    ["chip:10", "uno:11", "y50 x185 y262", "#4C9BE0", "Chip pin 10, through 1 kΩ", "1 kΩ"],
    ["chip:9", "uno:12", "y40 x175 y272", "#48A868", "Chip pin 9, through 1 kΩ", "1 kΩ"],
    ["chip:8", "uno:13", "y30 x165 y282", "#A97BE0", "Chip pin 8, through 1 kΩ", "1 kΩ"],
    ["chip:7", "uno:GND.3", "y162 x450 y496", "#8A98A3", "Pin 7 is ground on all six types"],
    ["chip:14", "uno:5V", "y18 x470 y508", "#E05252", "Pin 14 is 5 V on all six types"]
   ]
  }
 }
});
