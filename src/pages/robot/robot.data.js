// x / y are percentages of the robot image
export const parts = [
  {
    id: "antennae",
    x: 73,
    y: 14.5,
    name: "Antennae",
    text: "Wi-Fi 7 and Thread on the left, position tracking on the right. They droop a little when he is offline.",
  },
  {
    id: "visor",
    x: 53.5,
    y: 32,
    name: "Visor",
    text: "A curved display in front of two depth cameras. His eyes show what he is doing: blue for ready, violet for thinking.",
  },
  {
    id: "ears",
    x: 24.5,
    y: 31,
    name: "Ear dials",
    text: "Turn the right one for volume. Press the left one to cut power to every microphone.",
  },
  {
    id: "core",
    x: 50,
    y: 54.5,
    name: "Core",
    text: "The on-board computer and an 86 Wh battery, sealed in a shell you can wipe clean.",
  },
  {
    id: "hands",
    x: 83,
    y: 68.5,
    name: "Hands",
    text: "Five fingers with touch sensing. Careful enough for an egg, strong enough for a full kettle.",
  },
  {
    id: "thrusters",
    x: 31.5,
    y: 83,
    name: "Thrusters",
    text: "Two ducted ion thrusters that stay cool to the touch and hover at 24 decibels.",
  },
];

export const specs = [
  ["Height", "62 cm"],
  ["Weight", "2.9 kg"],
  ["Flight time", "9 hours"],
  ["Charging", "40 minutes on the dock"],
  ["Top speed", "6 km/h, walking pace"],
  ["Lift", "2 kg"],
  ["Noise", "24 dB at one metre"],
  ["Languages", "46, including mixed sentences"],
];

export const finishes = [
  {
    id: "aurora",
    name: "Aurora",
    text: "The original. Pearl shell with violet and blue light.",
    filter: "none",
  },
  {
    id: "ember",
    name: "Ember",
    text: "Warm light and a copper tint, made for evenings.",
    filter: "hue-rotate(95deg) saturate(1.15)",
  },
  {
    id: "tide",
    name: "Tide",
    text: "Sea green all over, and easy to spot outdoors.",
    filter: "hue-rotate(-95deg) saturate(1.1)",
  },
  {
    id: "graphite",
    name: "Graphite",
    text: "No colour at all, for people who like it quiet.",
    filter: "grayscale(1) contrast(1.08)",
  },
];
