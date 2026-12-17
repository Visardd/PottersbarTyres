import { openingHours } from "../data/site";

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Current day and time in Potters Bar, whatever the visitor's timezone. */
const nowInLondon = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return {
    day: DAY_INDEX[get("weekday")],
    minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")),
  };
};

/**
 * Returns { open, label, today } e.g.
 * { open: true,  label: "Open now · closes 18:00", today: 4 }
 * { open: false, label: "Closed · opens Mon 08:00", today: 0 }
 */
export const getOpenStatus = (date = new Date()) => {
  const { day, minutes } = nowInLondon(date);
  const todays = openingHours[day];

  if (todays) {
    const [start, end] = todays.map(toMinutes);
    if (minutes >= start && minutes < end) {
      return { open: true, label: `Open now · closes ${todays[1]}`, today: day };
    }
    if (minutes < start) {
      return { open: false, label: `Closed · opens today ${todays[0]}`, today: day };
    }
  }

  for (let i = 1; i <= 7; i += 1) {
    const next = (day + i) % 7;
    if (openingHours[next]) {
      const when = i === 1 ? "tomorrow" : DAY_NAMES[next].slice(0, 3);
      return { open: false, label: `Closed · opens ${when} ${openingHours[next][0]}`, today: day };
    }
  }
  return { open: false, label: "Closed", today: day };
};
