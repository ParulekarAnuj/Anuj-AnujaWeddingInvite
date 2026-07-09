// Wedding constants
export const WEDDING = {
  bride: "Anuja",
  groom: "Anuj",
  // 15 December 2026, 10:07 AM (IST)
  date: new Date("2026-12-15T10:07:00+05:30"),
  venue: {
    name: "Megh Malhar, Sayaji Hotel",
    city: "Kolhapur",
    address: "Sayaji Hotel Kolhapur, R S No 187/A/1, Kolhapur - Pune Highway, Ujalaiwadi, Kolhapur, Maharashtra 416004",
    mapsQuery: "Sayaji+Hotel+Kolhapur+Megh+Malhar",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Sayaji+Hotel+Kolhapur+Megh+Malhar",
    embed: "https://www.google.com/maps?q=Sayaji%20Hotel%20Kolhapur%20Megh%20Malhar&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },
  events: [
    // Day 1 — 14 December 2026
    { day: "Day 1", name: "Haldi",              time: "10:00 AM",           date: "14 Dec 2026", note: "A morning of turmeric, laughter and blessings from the elders." },
    { day: "Day 1", name: "Sangeet",            time: "7:30 PM",            date: "14 Dec 2026", note: "An evening of dance, dhol, and stories from both families — the perfect close to Day 1." },
    // Day 2 — 15 December 2026
    { day: "Day 2", name: "Vidhi & Muhurtam",   time: "10:07 AM",           date: "15 Dec 2026", note: "The sacred pre-wedding vidhis followed by the auspicious muhurtam at Megh Malhar Hall." },
    { day: "Day 2", name: "Mangalashtaka",      time: "11:00 AM",           date: "15 Dec 2026", note: "The traditional Maharashtrian wedding vows — the moment Anuj & Anuja become one." },
    { day: "Day 2", name: "Reception & Lunch",  time: "12:00 PM – 3:00 PM", date: "15 Dec 2026", note: "A grand Kolhapuri feast and blessings from family and friends." }
  ]
};

// Generate ICS file content
export function buildIcsFile() {
  const start = WEDDING.date;
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 15, 0, 0); // Muhurtam → Reception end at 3:00 PM

  const fmt = (d) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");

  const now = fmt(new Date());
  const uid = `anuj-anuja-wedding-${start.getTime()}@meghmalhar`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AnujAnuja//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    "SUMMARY:Wedding of Anuj & Anuja — Muhurtam, Mangalashtaka & Reception",
    `LOCATION:${WEDDING.venue.name}, ${WEDDING.venue.city}`,
    "DESCRIPTION:With families' blessings, Anuj & Anuja invite you to celebrate their wedding.",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  return ics;
}

export function downloadIcs() {
  const blob = new Blob([buildIcsFile()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Anuj-Anuja-Wedding.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
