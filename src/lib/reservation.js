import { readJson, writeJson } from "./storage";

/** The visitor's simulated place on the waiting list, one per browser. */
const KEY = "gptbot.reservation";

export const uses = [
  {
    id: "home",
    name: "At home",
    text: "Family, chores and finding the other sock",
  },
  { id: "work", name: "At work", text: "Notes, research and quiet meetings" },
  {
    id: "school",
    name: "At school",
    text: "Tutoring, reading and endless questions",
  },
  { id: "curious", name: "Not sure yet", text: "I just want to meet him" },
];

export const findUse = (id) => uses.find((use) => use.id === id);

export const getReservation = () => readJson(KEY);

/** Saves `{ name, email, use, finish }` and returns it with a list number. */
export function reserve(details) {
  const reservation = {
    ...details,
    // the hero says 1,600 people signed up before you
    number: 1601 + Math.floor(Math.random() * 900),
  };
  writeJson(KEY, reservation);
  return reservation;
}

export const cancelReservation = () => localStorage.removeItem(KEY);
