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

export const findFinish = (id) => finishes.find((finish) => finish.id === id);
